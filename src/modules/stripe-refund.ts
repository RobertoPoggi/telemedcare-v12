/**
 * STRIPE-REFUND.TS
 * Rimborso carta ("soddisfatto o rimborsato", 30 giorni): UNICA logica D1 condivisa tra
 *   - rotta CRM  (POST /api/admin/payments/:proformaId/refund e la variante da sessione admin del pannello),
 *   - webhook Stripe `charge.refunded` (rimborso fatto dalla Dashboard Stripe o da qualunque altra via).
 * I due percorsi convergono su `applicaRimborsi`: stessi stati, stesso log, stesso guard idempotente.
 *
 * Regole
 *  - La verita' e' Stripe. Prima di creare un rimborso si leggono i rimborsi gia' esistenti sul Payment Intent:
 *    se il totale e' gia' rimborsato NON si richiama Stripe e si risponde con lo stato attuale (doppio click).
 *    In piu' la POST /v1/refunds porta un Idempotency-Key legato a (proforma, residuo, importo): due richieste
 *    concorrenti identiche producono un solo rimborso.
 *  - D1, dopo la conferma di Stripe, in un'unica transazione (db.batch):
 *      proforma  -> REFUNDED (totale) | PARTIALLY_REFUNDED (parziale) + refunded_at, refund_reason, refund_id, refunded_amount_cents
 *      payments  -> REFUNDED (solo a rimborso totale; la riga e' trovata da stripe_payment_intent_id, 0 righe e' ammesso)
 *      leads     -> REFUNDED (solo a rimborso totale; con rimborso parziale il cliente resta cliente: stato invariato)
 *      refund_log-> una riga per refund id (operatore, motivazione, importo, id Stripe, origine, email_sent_at)
 *  - Guard idempotente: refund_log.refund_id e' UNIQUE. Un rimborso gia' registrato (es. partito dal CRM, poi
 *    consegnato anche dal webhook) non cambia nulla e non rimanda l'email.
 *  - Email di conferma al cliente: una sola per refund id (marcatore atomico refund_log.email_sent_at, stesso schema
 *    di proforma.config_email_sent_at; rilasciato se l'invio fallisce). NON scrive in `email_logs` e NON tocca
 *    il flusso/marcatore dell'email di configurazione.
 *  - Bonifico: nessun payment_intent_id -> 400, nulla viene toccato (il bonifico si rimborsa a mano).
 *
 * Schema: il deploy non applica le migration D1, quindi colonne e tabella nascono a runtime (assicuraSchemaRimborso):
 * colonne nullable solo se assenti (PRAGMA table_info) + CREATE TABLE IF NOT EXISTS. migrations/0110_refund_log.sql
 * resta come documentazione/applicazione manuale.
 */
import { assicuraColonnaPaymentIntent } from './stripe-webhook-route'
import { createStripeService, StripeService } from './stripe-service'
import type { StripeRefund } from './stripe-service'

export const STATO_RIMBORSATO = 'REFUNDED'
export const STATO_RIMBORSATO_PARZIALE = 'PARTIALLY_REFUNDED'
export const MSG_BONIFICO = 'Rimborso carta non applicabile: pagamento via bonifico'

export type EsitoHttp = { status: number; body: Record<string, any> }

/** Hook di test: sostituisce l'invio reale dell'email di rimborso (nessuna rete). */
export const hooks: {
  emailSender: null | ((msg: { to: string; subject: string; html: string; text: string }, env: any) => Promise<{ success: boolean; error?: string }>)
} = { emailSender: null }

// ---------------------------------------------------------------------------------------------
// Schema (guard a runtime)
// ---------------------------------------------------------------------------------------------
let schemaVerificatoPer: any = null

export async function assicuraSchemaRimborso(db: any): Promise<void> {
  if (!db || typeof db.prepare !== 'function') return
  // colonne di pagamento + colonne di rimborso su proforma (elenco in stripe-webhook-route.ts, solo se assenti)
  await assicuraColonnaPaymentIntent(db)
  try {
    await db.prepare(`CREATE TABLE IF NOT EXISTS refund_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      refund_id TEXT NOT NULL UNIQUE,
      proforma_id TEXT,
      numero_proforma TEXT,
      lead_id TEXT,
      payment_intent_id TEXT NOT NULL,
      importo_cents INTEGER NOT NULL,
      valuta TEXT DEFAULT 'eur',
      stato_stripe TEXT,
      operatore TEXT,
      motivazione TEXT,
      origine TEXT NOT NULL,
      stato_proforma TEXT,
      email_sent_at TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    )`).run()
    await db.prepare('CREATE INDEX IF NOT EXISTS idx_refund_log_pi ON refund_log(payment_intent_id)').run()
  } catch (errore) {
    console.warn('⚠️ [REFUND] Tabella refund_log non creata:', String(errore))
  }
}

// ---------------------------------------------------------------------------------------------
// Utilita'
// ---------------------------------------------------------------------------------------------
export function formattaEuro(cents: number): string {
  // formato italiano deterministico (1.234,56), indipendente dall'ICU del runtime
  const neg = cents < 0
  const abs = Math.abs(Math.round(cents))
  const intero = String(Math.floor(abs / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  const dec = String(abs % 100).padStart(2, '0')
  return `€ ${neg ? '-' : ''}${intero},${dec}`
}

function rimborsoValido(r: StripeRefund | any): boolean {
  const s = String(r?.status || 'succeeded').toLowerCase()
  return s !== 'failed' && s !== 'canceled'
}

function esc(v: unknown): string {
  return String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch] as string))
}

async function tabellaEsiste(db: any, nome: string): Promise<boolean> {
  try {
    const r = await db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name = ?").bind(nome).first()
    return !!r
  } catch { return false }
}

/** Trova la proforma da id numerico o numero_proforma. */
export async function trovaProforma(db: any, riferimento: string): Promise<any | null> {
  const ref = String(riferimento || '').trim()
  if (!ref) return null
  return (await db.prepare('SELECT * FROM proforma WHERE numero_proforma = ? OR CAST(id AS TEXT) = ? LIMIT 1').bind(ref, ref).first()) || null
}

/** Lead della proforma: prima proforma.leadId, poi contracts.leadId. Niente `l.*` (leads ha 100 colonne). */
export async function trovaLeadDellaProforma(db: any, proforma: any): Promise<any | null> {
  let leadId: string | null = proforma?.leadId || null
  if (!leadId && proforma?.contract_id) {
    try {
      const c = await db.prepare('SELECT leadId FROM contracts WHERE id = ? LIMIT 1').bind(proforma.contract_id).first()
      leadId = c?.leadId || null
    } catch { /* nessun contratto */ }
  }
  if (!leadId) return null
  return (await db.prepare('SELECT id, email, status, nomeRichiedente, cognomeRichiedente FROM leads WHERE id = ? LIMIT 1').bind(leadId).first()) || null
}

export interface RimborsoDaRegistrare {
  id: string
  amount: number // centesimi
  currency?: string
  status?: string
  operatore: string
  motivazione: string | null
  origine: 'crm' | 'stripe_dashboard'
}

/** Normalizza un oggetto Refund di Stripe; operatore/motivazione se presenti nei metadata (rimborsi partiti dal CRM). */
export function daRefundStripe(r: any, predefiniti?: { operatore?: string; motivazione?: string | null; origine?: 'crm' | 'stripe_dashboard' }): RimborsoDaRegistrare {
  const md = r?.metadata || {}
  const dalCrm = md.origine === 'crm'
  return {
    id: String(r.id),
    amount: Number(r.amount || 0),
    currency: r.currency || 'eur',
    status: r.status,
    operatore: predefiniti?.operatore || md.operatore || (dalCrm ? 'crm' : 'stripe_dashboard'),
    motivazione: predefiniti?.motivazione ?? md.motivazione ?? (r.reason ? `Stripe: ${r.reason}` : null),
    origine: predefiniti?.origine || (dalCrm ? 'crm' : 'stripe_dashboard'),
  }
}

// ---------------------------------------------------------------------------------------------
// Cuore condiviso: applica i rimborsi a D1 (CRM e webhook)
// ---------------------------------------------------------------------------------------------
export interface EsitoApplicazione {
  nuovi: string[]            // refund id registrati in questa chiamata
  stato: string              // REFUNDED | PARTIALLY_REFUNDED
  cambiato: boolean          // false = D1 era gia' coerente, nessuna scrittura
  totaleRimborsatoCents: number
  proformaId: any
  leadId: string | null
}

export async function applicaRimborsi(db: any, args: {
  proforma: any
  paymentIntentId: string
  chargeAmountCents: number
  totaleRimborsatoCents: number
  rimborsi: RimborsoDaRegistrare[]
}): Promise<EsitoApplicazione> {
  const { proforma, paymentIntentId, chargeAmountCents, rimborsi } = args
  const totale = Math.max(0, Math.min(args.totaleRimborsatoCents, chargeAmountCents || args.totaleRimborsatoCents))
  const stato = chargeAmountCents > 0 && totale >= chargeAmountCents ? STATO_RIMBORSATO : STATO_RIMBORSATO_PARZIALE
  const totaleCompleto = stato === STATO_RIMBORSATO
  const lead = await trovaLeadDellaProforma(db, proforma)

  // refund id gia' registrati (guard idempotente)
  const nuovi: RimborsoDaRegistrare[] = []
  for (const r of rimborsi.filter(rimborsoValido)) {
    const gia = await db.prepare('SELECT 1 AS x FROM refund_log WHERE refund_id = ?').bind(r.id).first()
    if (!gia) nuovi.push(r)
  }

  const coerente =
    String(proforma.status || '').toUpperCase() === stato &&
    Number(proforma.refunded_amount_cents ?? -1) === totale &&
    (!totaleCompleto || !lead || String(lead.status || '').toUpperCase() === STATO_RIMBORSATO)
  if (!nuovi.length && coerente) {
    return { nuovi: [], stato, cambiato: false, totaleRimborsatoCents: totale, proformaId: proforma.id, leadId: lead?.id || null }
  }

  const ultimo = nuovi.length ? nuovi[nuovi.length - 1] : null
  const stmts: any[] = []
  for (const r of nuovi) {
    stmts.push(db.prepare(`INSERT INTO refund_log
        (refund_id, proforma_id, numero_proforma, lead_id, payment_intent_id, importo_cents, valuta, stato_stripe, operatore, motivazione, origine, stato_proforma)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(refund_id) DO NOTHING`)
      .bind(r.id, String(proforma.id), proforma.numero_proforma || null, lead?.id || null, paymentIntentId, r.amount,
        r.currency || 'eur', r.status || null, r.operatore, r.motivazione, r.origine, stato))
  }
  stmts.push(db.prepare(`UPDATE proforma SET
        status = ?,
        payment_intent_id = COALESCE(payment_intent_id, ?),
        refunded_amount_cents = ?,
        refunded_at = CASE WHEN ? THEN datetime('now') ELSE refunded_at END,
        refund_reason = COALESCE(?, refund_reason),
        refund_id = COALESCE(?, refund_id),
        updated_at = datetime('now')
      WHERE id = ?`)
    .bind(stato, paymentIntentId, totale, ultimo ? 1 : 0, ultimo?.motivazione ?? null, ultimo?.id ?? null, proforma.id))

  if (totaleCompleto) {
    if (await tabellaEsiste(db, 'payments')) {
      stmts.push(db.prepare(`UPDATE payments SET status = 'REFUNDED', updated_at = datetime('now') WHERE stripe_payment_intent_id = ?`).bind(paymentIntentId))
    }
    if (lead?.id) {
      stmts.push(db.prepare(`UPDATE leads SET status = 'REFUNDED', updated_at = datetime('now') WHERE id = ?`).bind(lead.id))
    }
  }

  // "stessa transazione": db.batch di D1 e' atomico (tutto o niente).
  if (typeof db.batch === 'function') await db.batch(stmts)
  else for (const s of stmts) await s.run()

  return { nuovi: nuovi.map(r => r.id), stato, cambiato: true, totaleRimborsatoCents: totale, proformaId: proforma.id, leadId: lead?.id || null }
}

// ---------------------------------------------------------------------------------------------
// Email di conferma al cliente (una per refund id)
// ---------------------------------------------------------------------------------------------
export function costruisciEmailRimborso(p: {
  nome?: string | null
  numeroProforma: string
  importoCents: number
  totale: boolean
  last4?: string | null
}): { subject: string; html: string; text: string } {
  const importo = formattaEuro(p.importoCents)
  const carta = p.last4 ? `carta •••• ${p.last4}` : 'la carta utilizzata per il pagamento'
  const saluto = p.nome ? `Gentile ${p.nome},` : 'Gentile cliente,'
  const tipo = p.totale ? 'rimborso' : 'rimborso parziale'
  const subject = `Conferma ${tipo} - proforma ${p.numeroProforma}`
  const righe = [
    `Abbiamo disposto il ${tipo} di ${importo} relativo alla proforma ${p.numeroProforma}.`,
    `Il denaro sara' riaccreditato sulla ${carta}.`,
    `Tempi di accredito: 5-10 giorni lavorativi, a seconda della banca emittente.`,
  ]
  const text = [saluto, '', ...righe, '', 'Per qualsiasi chiarimento puoi rispondere a questa email.', '', 'eCura'].join('\n')
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#1f2937">
  <h2 style="color:#0e7490">Conferma ${esc(tipo)}</h2>
  <p>${esc(saluto)}</p>
  <p>abbiamo disposto il ${esc(tipo)} di <strong>${esc(importo)}</strong> relativo alla proforma <strong>${esc(p.numeroProforma)}</strong>.</p>
  <table style="border-collapse:collapse;margin:16px 0">
    <tr><td style="padding:4px 12px 4px 0;color:#6b7280">Importo</td><td><strong>${esc(importo)}</strong></td></tr>
    <tr><td style="padding:4px 12px 4px 0;color:#6b7280">Proforma</td><td>${esc(p.numeroProforma)}</td></tr>
    <tr><td style="padding:4px 12px 4px 0;color:#6b7280">Accredito su</td><td>${p.last4 ? 'carta &bull;&bull;&bull;&bull; ' + esc(p.last4) : 'la carta utilizzata per il pagamento'}</td></tr>
    <tr><td style="padding:4px 12px 4px 0;color:#6b7280">Tempi</td><td>5-10 giorni lavorativi</td></tr>
  </table>
  <p>Per qualsiasi chiarimento puoi rispondere a questa email.</p>
  <p>eCura</p>
</div>`
  return { subject, html, text }
}

async function invioEmail(msg: { to: string; subject: string; html: string; text: string }, env: any): Promise<{ success: boolean; error?: string }> {
  if (hooks.emailSender) return hooks.emailSender(msg, env)
  // stesso canale delle altre email (EmailService: Brevo primario, Resend di riserva, kill switch EMAIL_EMERGENCY_STOP).
  // EmailService non scrive in `email_logs`.
  const { EmailService } = await import('./email-service')
  const r: any = await new EmailService(env).sendEmail(msg)
  return { success: r?.success === true, error: r?.success ? undefined : String(r?.error || 'invio non riuscito') }
}

/**
 * Invia l'email di conferma per ciascun refund id passato, UNA volta sola: il marcatore refund_log.email_sent_at
 * si prende con un UPDATE condizionato (atomico) e si rilascia se l'invio fallisce.
 * Ritorna i refund id per cui l'email e' stata effettivamente inviata in questa chiamata.
 */
export async function inviaEmailRimborsi(db: any, env: any, p: {
  refundIds: string[]
  proforma: any
  lead: any | null
  chargeAmountCents: number
  last4?: string | null
}): Promise<string[]> {
  const inviate: string[] = []
  const to = p.lead?.email ? String(p.lead.email).trim() : ''
  if (!to) {
    console.warn(`⚠️ [REFUND] Nessuna email cliente per proforma ${p.proforma?.numero_proforma}: conferma non inviata`)
    return inviate
  }
  for (const refundId of p.refundIds) {
    const riga: any = await db.prepare('SELECT importo_cents, stato_proforma FROM refund_log WHERE refund_id = ?').bind(refundId).first()
    if (!riga) continue
    const preso = await db.prepare(`UPDATE refund_log SET email_sent_at = datetime('now') WHERE refund_id = ? AND email_sent_at IS NULL`).bind(refundId).run()
    if (Number(preso?.meta?.changes ?? 0) < 1) continue // gia' inviata (o in invio da un altro percorso)
    let esito: { success: boolean; error?: string }
    try {
      const msg = costruisciEmailRimborso({
        nome: p.lead?.nomeRichiedente,
        numeroProforma: String(p.proforma?.numero_proforma || ''),
        importoCents: Number(riga.importo_cents),
        totale: Number(riga.importo_cents) >= p.chargeAmountCents,
        last4: p.last4,
      })
      esito = await invioEmail({ to, ...msg }, env)
    } catch (e) {
      esito = { success: false, error: String(e) }
    }
    if (esito.success) {
      inviate.push(refundId)
    } else {
      console.error(`❌ [REFUND] Email conferma non inviata (${refundId}): ${esito.error}`)
      try { await db.prepare('UPDATE refund_log SET email_sent_at = NULL WHERE refund_id = ?').bind(refundId).run() } catch { /* ignora */ }
    }
  }
  return inviate
}

// ---------------------------------------------------------------------------------------------
// Rimborso dal CRM
// ---------------------------------------------------------------------------------------------
export function riepilogoProforma(p: any) {
  return {
    id: p.id,
    numero_proforma: p.numero_proforma,
    status: p.status,
    refunded_at: p.refunded_at ?? null,
    refund_reason: p.refund_reason ?? null,
    refund_id: p.refund_id ?? null,
    refunded_amount_cents: p.refunded_amount_cents ?? null,
  }
}

export async function eseguiRimborsoCrm(args: {
  db: any
  env: any
  proformaRef: string
  importo?: unknown
  motivazione?: unknown
  operatore: string
  stripe?: StripeService
}): Promise<EsitoHttp> {
  const { db, env, operatore } = args
  const motivazione = typeof args.motivazione === 'string' ? args.motivazione.trim() : ''
  if (!motivazione) return { status: 400, body: { success: false, error: 'Motivazione obbligatoria' } }
  if (motivazione.length > 500) return { status: 400, body: { success: false, error: 'Motivazione troppo lunga (max 500 caratteri)' } }

  let importo: number | undefined
  if (args.importo !== undefined && args.importo !== null && args.importo !== '') {
    const n = Number(args.importo)
    if (!Number.isInteger(n) || n <= 0) {
      return { status: 400, body: { success: false, error: 'Importo non valido: indicare un intero positivo in centesimi (omesso = rimborso totale)' } }
    }
    importo = n
  }

  if (!db) return { status: 503, body: { success: false, error: 'Database non disponibile' } }
  await assicuraSchemaRimborso(db)

  const proforma = await trovaProforma(db, args.proformaRef)
  if (!proforma) return { status: 404, body: { success: false, error: 'Proforma non trovata' } }

  const paymentIntentId = String(proforma.payment_intent_id || '').trim()
  const stato = String(proforma.status || '').toUpperCase()
  if (!paymentIntentId) {
    if (stato === 'PAID' || stato === STATO_RIMBORSATO || stato === STATO_RIMBORSATO_PARZIALE) {
      return { status: 400, body: { success: false, error: MSG_BONIFICO, suggerimento: 'Per registrare un rimborso già fatto via bonifico usa POST /api/admin/payments/:proformaId/manual-refund' } }
    }
    return { status: 409, body: { success: false, error: 'Proforma non pagata: nessun rimborso da effettuare' } }
  }
  if (!['PAID', STATO_RIMBORSATO, STATO_RIMBORSATO_PARZIALE].includes(stato)) {
    return { status: 409, body: { success: false, error: `Proforma in stato ${stato || 'sconosciuto'}: rimborsabile solo se PAID` } }
  }

  let stripe = args.stripe
  try {
    stripe = stripe || createStripeService(env)

    // 1) La verita' e' Stripe: addebito (importo, gia' rimborsato, ultime 4 cifre) + rimborsi esistenti
    const addebito = await stripe.retrieveCharge(paymentIntentId)
    const esistenti = (await stripe.listRefunds(paymentIntentId)).filter(rimborsoValido)
    const sommaEsistenti = esistenti.reduce((s, r) => s + Number(r.amount || 0), 0)
    const giaRimborsato = Math.max(addebito.amount_refunded, sommaEsistenti)
    const residuo = addebito.amount - giaRimborsato

    // 2) Rimborso totale gia' presente: nessuna nuova chiamata, D1 riallineata e stato attuale in risposta
    if (residuo <= 0) {
      const esito = await applicaRimborsi(db, {
        proforma, paymentIntentId, chargeAmountCents: addebito.amount, totaleRimborsatoCents: giaRimborsato,
        rimborsi: esistenti.map(r => daRefundStripe(r, { operatore, motivazione, origine: 'crm' })),
      })
      const aggiornata = await trovaProforma(db, String(proforma.id))
      return { status: 200, body: {
        success: true, giaRimborsato: true, creato: false,
        message: 'Rimborso totale gia\' presente su Stripe: nessuna nuova richiesta',
        proforma: riepilogoProforma(aggiornata), stato: esito.stato, residuo_cents: 0,
        rimborsi: esistenti.map(r => ({ id: r.id, amount: r.amount, status: r.status })),
      } }
    }

    if (importo !== undefined && importo > residuo) {
      return { status: 400, body: { success: false, error: `Importo superiore al residuo rimborsabile (${formattaEuro(residuo)})`, residuo_cents: residuo } }
    }
    const daRimborsare = importo ?? residuo

    // 3) Chiamata Stripe (Idempotency-Key: stessa richiesta sullo stesso stato = stesso rimborso)
    const nuovo = await stripe.createRefund({
      paymentIntentId,
      amount: daRimborsare,
      reason: 'requested_by_customer',
      metadata: {
        origine: 'crm',
        proforma_number: String(proforma.numero_proforma || ''),
        operatore,
        motivazione: motivazione.slice(0, 450),
      },
      idempotencyKey: `crm-refund:${proforma.id}:${paymentIntentId}:${giaRimborsato}:${daRimborsare}`,
    })
    if (!nuovo?.id || !rimborsoValido(nuovo)) {
      return { status: 502, body: { success: false, error: `Stripe non ha accettato il rimborso (stato: ${nuovo?.status || 'sconosciuto'})` } }
    }

    // 4) D1, dopo la conferma di Stripe (rimborsi gia' esistenti + quello appena creato; i gia' registrati vengono ignorati)
    const tutti = [...esistenti.filter(r => r.id !== nuovo.id), nuovo]
    const esito = await applicaRimborsi(db, {
      proforma, paymentIntentId, chargeAmountCents: addebito.amount,
      totaleRimborsatoCents: giaRimborsato + Number(nuovo.amount ?? daRimborsare),
      rimborsi: tutti.map(r => r.id === nuovo.id
        ? daRefundStripe({ ...r, amount: Number(r.amount ?? daRimborsare) }, { operatore, motivazione, origine: 'crm' })
        : daRefundStripe(r)),
    })

    // 5) Email di conferma al cliente (una per refund id)
    const lead = await trovaLeadDellaProforma(db, proforma)
    const inviate = await inviaEmailRimborsi(db, env, {
      refundIds: [nuovo.id], proforma, lead, chargeAmountCents: addebito.amount, last4: addebito.last4,
    })

    const aggiornata = await trovaProforma(db, String(proforma.id))
    return { status: 200, body: {
      success: true, giaRimborsato: false, creato: true,
      message: esito.stato === STATO_RIMBORSATO ? 'Rimborso totale effettuato' : 'Rimborso parziale effettuato',
      refund: { id: nuovo.id, amount: Number(nuovo.amount ?? daRimborsare), status: nuovo.status },
      proforma: riepilogoProforma(aggiornata), stato: esito.stato,
      residuo_cents: Math.max(0, addebito.amount - esito.totaleRimborsatoCents),
      emailInviata: inviate.includes(nuovo.id),
    } }
  } catch (errore) {
    const msg = errore instanceof Error ? errore.message : String(errore)
    console.error('❌ [REFUND] Errore rimborso:', msg)
    return { status: msg.startsWith('Stripe') || msg.includes('STRIPE_SECRET_KEY') ? 502 : 500, body: { success: false, error: msg } }
  }
}

// ---------------------------------------------------------------------------------------------
// Webhook charge.refunded (Dashboard-first o qualunque rimborso non partito dal CRM)
// ---------------------------------------------------------------------------------------------
export async function gestisciChargeRefunded(
  charge: any,
  db: any,
  env?: any,
  stripeIniettato?: StripeService
): Promise<{ success: boolean; message: string; error?: string }> {
  const paymentIntentId = String(charge?.payment_intent || '').trim()
  if (!paymentIntentId) return { success: true, message: 'charge.refunded senza payment_intent: ignorato' }
  await assicuraSchemaRimborso(db)

  // proforma: per payment_intent_id, poi per riga payments, poi per metadata.proforma_number
  let proforma: any = await db.prepare('SELECT * FROM proforma WHERE payment_intent_id = ? LIMIT 1').bind(paymentIntentId).first()
  if (!proforma && await tabellaEsiste(db, 'payments')) {
    const pay: any = await db.prepare('SELECT proforma_id FROM payments WHERE stripe_payment_intent_id = ? LIMIT 1').bind(paymentIntentId).first()
    if (pay?.proforma_id) proforma = await trovaProforma(db, String(pay.proforma_id))
  }
  if (!proforma && charge?.metadata?.proforma_number) proforma = await trovaProforma(db, String(charge.metadata.proforma_number))
  if (!proforma) {
    console.log(`ℹ️ [STRIPE-WEBHOOK] charge.refunded ${charge?.id}: nessuna proforma per ${paymentIntentId}, ignorato`)
    return { success: true, message: `charge.refunded: nessuna proforma associata a ${paymentIntentId}` }
  }

  const importoAddebito = Number(charge.amount || 0)
  const rimborsatoStripe = Number(charge.amount_refunded || 0)
  const last4 = charge?.payment_method_details?.card?.last4 || null

  // Guard idempotente: se D1 gia' registra tutto cio' che Stripe ha rimborsato e lo stato e' coerente, non si fa nulla
  const logged: any = await db.prepare('SELECT COALESCE(SUM(importo_cents), 0) AS tot FROM refund_log WHERE payment_intent_id = ?').bind(paymentIntentId).first()
  const statoAtteso = importoAddebito > 0 && rimborsatoStripe >= importoAddebito ? STATO_RIMBORSATO : STATO_RIMBORSATO_PARZIALE
  if (Number(logged?.tot || 0) >= rimborsatoStripe && String(proforma.status || '').toUpperCase() === statoAtteso) {
    // gia' coerente; eventuale email non partita (invio fallito) viene ritentata, senza duplicati
    const lead = await trovaLeadDellaProforma(db, proforma)
    const pendenti: any[] = (await db.prepare('SELECT refund_id FROM refund_log WHERE payment_intent_id = ? AND email_sent_at IS NULL').bind(paymentIntentId).all())?.results || []
    if (pendenti.length) await inviaEmailRimborsi(db, env, { refundIds: pendenti.map(r => r.refund_id), proforma, lead, chargeAmountCents: importoAddebito, last4 })
    return { success: true, message: `charge.refunded: proforma ${proforma.numero_proforma} gia' allineata (${statoAtteso}), nessuna modifica` }
  }

  // Elenco rimborsi: dall'evento se presente (API version con charge.refunds), altrimenti da Stripe
  let elenco: any[] = Array.isArray(charge?.refunds?.data) ? charge.refunds.data : []
  if (!elenco.length) {
    try {
      const stripe = stripeIniettato || createStripeService(env || {})
      elenco = await stripe.listRefunds(paymentIntentId)
    } catch (e) {
      console.warn('⚠️ [STRIPE-WEBHOOK] Elenco rimborsi non recuperato, uso un id sintetico:', String(e))
    }
  }
  if (!elenco.length) {
    const prima = Number(logged?.tot || 0)
    elenco = [{ id: `chg_${charge.id}_${rimborsatoStripe}`, amount: Math.max(0, rimborsatoStripe - prima), currency: charge.currency, status: 'succeeded' }]
  }
  const validi = elenco.filter(rimborsoValido)
  const totale = Math.max(rimborsatoStripe, validi.reduce((s, r) => s + Number(r.amount || 0), 0))

  const esito = await applicaRimborsi(db, {
    proforma, paymentIntentId, chargeAmountCents: importoAddebito || totale, totaleRimborsatoCents: totale,
    rimborsi: validi.map(r => daRefundStripe(r)),
  })

  // Email al cliente (una per refund id; i rimborsi partiti dal CRM hanno gia' il marcatore)
  const lead = await trovaLeadDellaProforma(db, proforma)
  const inviate = await inviaEmailRimborsi(db, env, {
    refundIds: validi.map(r => String(r.id)), proforma, lead, chargeAmountCents: importoAddebito || totale, last4,
  })

  return {
    success: true,
    message: esito.cambiato
      ? `Rimborso registrato per proforma ${proforma.numero_proforma}: ${esito.stato} (${esito.nuovi.length} nuovi, email ${inviate.length})`
      : `charge.refunded: proforma ${proforma.numero_proforma} gia' allineata (${esito.stato}), nessuna modifica`,
  }
}

// ---------------------------------------------------------------------------------------------
// Info per il pannello admin (nessun dato sensibile: il payment_intent_id non esce dal server)
// ---------------------------------------------------------------------------------------------
export async function infoRimborsiLead(db: any, leadId: string): Promise<EsitoHttp> {
  if (!db) return { status: 503, body: { success: false, error: 'Database non disponibile' } }
  await assicuraSchemaRimborso(db)
  const righe: any[] = (await db.prepare(
    `SELECT p.* FROM proforma p
     LEFT JOIN contracts c ON p.contract_id = c.id
     WHERE p.leadId = ? OR c.leadId = ?
     ORDER BY p.id DESC LIMIT 20`
  ).bind(leadId, leadId).all())?.results || []
  const proforma: any[] = []
  for (const p of righe) {
    const stato = String(p.status || '').toUpperCase()
    const cartaPagata = !!p.payment_intent_id
    // carta: rimborsi del payment intent; bonifico: la registrazione manuale di questa proforma (origine manuale_bonifico)
    const log: any[] = (await db.prepare(
      `SELECT refund_id, importo_cents, operatore, motivazione, origine, stato_proforma, email_sent_at, created_at
         FROM refund_log
        WHERE (payment_intent_id = ? AND ? <> '') OR (proforma_id = ? AND origine = 'manuale_bonifico')
        ORDER BY id`
    ).bind(String(p.payment_intent_id || ''), String(p.payment_intent_id || ''), String(p.id)).all())?.results || []
    proforma.push({
      id: p.id,
      numero_proforma: p.numero_proforma,
      status: p.status,
      prezzo_totale: p.prezzo_totale,
      pagata_con_carta: cartaPagata,
      rimborsabile: cartaPagata && (stato === 'PAID' || stato === STATO_RIMBORSATO_PARZIALE),
      // bonifico: solo registrazione D1 del rimborso totale gia' fatto a mano (nessuna chiamata a Stripe)
      rimborsabile_bonifico: !cartaPagata && stato === 'PAID',
      paid_at: p.paid_at ?? null,
      refunded_at: p.refunded_at ?? null,
      refund_reason: p.refund_reason ?? null,
      refund_id: p.refund_id ?? null,
      refunded_amount_cents: p.refunded_amount_cents ?? null,
      rimborsi: log,
    })
  }
  return { status: 200, body: { success: true, proforma } }
}
