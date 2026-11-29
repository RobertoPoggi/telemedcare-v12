/**
 * RIMBORSO-BONIFICO.TS
 * Registrazione su D1 di un rimborso GIA' FATTO A MANO per un pagamento con bonifico.
 * Nessuna chiamata a Stripe, nessuna email al cliente (il rimborso bonifico lo comunicate voi), nessun email_logs,
 * nessun contatto con il flusso/marcatore dell'email di configurazione.
 *
 *  - Solo proforma SENZA payment_intent_id. Se ha un payment_intent -> 400 con il suggerimento della rotta carta.
 *  - Importo sempre TOTALE (il bonifico non fa parziale: se mai serve, si registra a mano). Un `importo` nel body e' rifiutato.
 *  - Importo registrato: somma delle righe `payments` COMPLETED della proforma; se non ce ne sono, totale proforma IVA inclusa.
 *  - Un'unica db.batch (atomica): refund_log (origine manuale_bonifico), proforma -> REFUNDED (+ refunded_at, motivazione,
 *    importo), payments COMPLETED -> REFUNDED, lead -> REFUNDED.
 *  - Guard idempotente: proforma gia' REFUNDED -> nessuna scrittura, si risponde con lo stato attuale. Anche con due click
 *    concorrenti: refund_log.refund_id e' deterministico (manual_bonifico_<id proforma>) e UNIQUE, l'INSERT e' il primo
 *    statement del batch, quindi il secondo batch fallisce per vincolo e va in rollback intero.
 *  - refunded_at: data_bonifico se indicata (quando avete girato il bonifico di ritorno), altrimenti il momento della
 *    registrazione. Il momento della registrazione resta comunque in refund_log.created_at.
 */
import {
  assicuraSchemaRimborso, trovaProforma, trovaLeadDellaProforma, riepilogoProforma, formattaEuro,
  STATO_RIMBORSATO,
} from './stripe-refund'
import type { EsitoHttp } from './stripe-refund'
import { totaleProformaIvaInclusa } from './stripe-carta'

export const ORIGINE_BONIFICO = 'manuale_bonifico'
export const MSG_PAGATA_CON_CARTA =
  'Rimborso bonifico non applicabile: il pagamento è con carta. Usa la rotta di rimborso carta (POST /api/admin/payments/:proformaId/refund)'

type DataNorm = { ok: true; valore: string | null } | { ok: false; errore: string }

/** data_bonifico: YYYY-MM-DD oppure YYYY-MM-DD[T ]HH:MM[:SS]; non nel futuro (tolleranza 1 giorno). Ritorna il valore da salvare. */
export function normalizzaDataBonifico(v: unknown, adesso: Date = new Date()): DataNorm {
  if (v === undefined || v === null || String(v).trim() === '') return { ok: true, valore: null }
  const t = String(v).trim()
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(t)
  const errore = 'data_bonifico non valida: usare il formato AAAA-MM-GG (oppure AAAA-MM-GG HH:MM)'
  if (!m) return { ok: false, errore }
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])]
  const hh = m[4] !== undefined ? Number(m[4]) : 0
  const mi = m[5] !== undefined ? Number(m[5]) : 0
  const ss = m[6] !== undefined ? Number(m[6]) : 0
  const dt = new Date(Date.UTC(y, mo - 1, d, hh, mi, ss))
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d || hh > 23 || mi > 59 || ss > 59) {
    return { ok: false, errore }
  }
  if (y < 2020) return { ok: false, errore: 'data_bonifico non plausibile (anteriore al 2020)' }
  if (dt.getTime() > adesso.getTime() + 24 * 3600 * 1000) return { ok: false, errore: 'data_bonifico nel futuro' }
  const p2 = (n: number) => String(n).padStart(2, '0')
  const solaData = m[4] === undefined
  return { ok: true, valore: solaData ? `${m[1]}-${m[2]}-${m[3]}` : `${m[1]}-${m[2]}-${m[3]} ${p2(hh)}:${p2(mi)}:${p2(ss)}` }
}

async function tabellaEsiste(db: any, nome: string): Promise<boolean> {
  try { return !!(await db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name = ?").bind(nome).first()) } catch { return false }
}

/** Importo da registrare, in centesimi: righe payments COMPLETED della proforma, altrimenti totale proforma IVA inclusa. */
async function importoBonificoCents(db: any, proforma: any): Promise<number> {
  if (await tabellaEsiste(db, 'payments')) {
    try {
      const r: any = await db.prepare(
        `SELECT COALESCE(SUM(importo), 0) AS tot FROM payments WHERE status = 'COMPLETED' AND proforma_id IN (?, ?)`
      ).bind(String(proforma.id), String(proforma.numero_proforma || '')).first()
      const tot = Number(r?.tot || 0)
      if (tot > 0) return Math.round(tot * 100)
    } catch { /* colonna importo assente: ripiega sul totale proforma */ }
  }
  let flags: any = {}
  try {
    if (proforma.leadId) flags = (await db.prepare('SELECT iva_esente, iva_agevolata FROM leads WHERE id = ?').bind(proforma.leadId).first()) || {}
  } catch { /* nessun flag IVA sul lead */ }
  return Math.round(totaleProformaIvaInclusa(proforma, flags) * 100)
}

async function righePagamentoCompletate(db: any, proforma: any): Promise<number> {
  if (!(await tabellaEsiste(db, 'payments'))) return 0
  try {
    const r: any = await db.prepare(`SELECT COUNT(*) AS n FROM payments WHERE status = 'COMPLETED' AND proforma_id IN (?, ?)`)
      .bind(String(proforma.id), String(proforma.numero_proforma || '')).first()
    return Number(r?.n || 0)
  } catch { return 0 }
}

export async function registraRimborsoBonifico(args: {
  db: any
  proformaRef: string
  motivazione?: unknown
  dataBonifico?: unknown
  importo?: unknown
  operatore: string
  adesso?: Date
}): Promise<EsitoHttp> {
  const { db, operatore } = args
  const motivazione = typeof args.motivazione === 'string' ? args.motivazione.trim() : ''
  if (!motivazione) return { status: 400, body: { success: false, error: 'Motivazione obbligatoria' } }
  if (motivazione.length > 500) return { status: 400, body: { success: false, error: 'Motivazione troppo lunga (max 500 caratteri)' } }
  if (args.importo !== undefined && args.importo !== null && args.importo !== '') {
    return { status: 400, body: { success: false, error: 'Importo non ammesso: il rimborso bonifico è sempre totale (un rimborso parziale si registra a mano)' } }
  }
  const data = normalizzaDataBonifico(args.dataBonifico, args.adesso)
  if (!data.ok) return { status: 400, body: { success: false, error: data.errore } }
  if (!db) return { status: 503, body: { success: false, error: 'Database non disponibile' } }

  try {
    await assicuraSchemaRimborso(db)
    const proforma = await trovaProforma(db, args.proformaRef)
    if (!proforma) return { status: 404, body: { success: false, error: 'Proforma non trovata' } }

    // con payment_intent il pagamento e' con carta: si rimborsa dalla rotta carta (che parla con Stripe)
    if (String(proforma.payment_intent_id || '').trim()) {
      return { status: 400, body: { success: false, error: MSG_PAGATA_CON_CARTA, suggerimento: 'POST /api/admin/payments/:proformaId/refund' } }
    }

    const stato = String(proforma.status || '').toUpperCase()
    const rispostaGia = async () => {
      const attuale = (await trovaProforma(db, String(proforma.id))) || proforma
      return { status: 200, body: {
        success: true, creato: false, giaRimborsato: true,
        message: 'Rimborso bonifico già registrato: nessuna modifica',
        proforma: riepilogoProforma(attuale), stato: STATO_RIMBORSATO,
      } }
    }
    if (stato === STATO_RIMBORSATO) return rispostaGia() // guard idempotente: nessuna scrittura
    if (stato !== 'PAID') {
      return { status: 409, body: { success: false, error: `Proforma in stato ${stato || 'sconosciuto'}: il rimborso si registra solo su una proforma PAID` } }
    }

    const lead = await trovaLeadDellaProforma(db, proforma)
    const importoCents = await importoBonificoCents(db, proforma)
    const nPagamenti = await righePagamentoCompletate(db, proforma)
    const refundId = `manual_bonifico_${proforma.id}`

    // INSERT del registro per primo e senza ON CONFLICT: se esiste gia' (doppio click concorrente) il batch intero va in rollback.
    const stmts: any[] = [
      db.prepare(`INSERT INTO refund_log
          (refund_id, proforma_id, numero_proforma, lead_id, payment_intent_id, importo_cents, valuta, stato_stripe, operatore, motivazione, origine, stato_proforma)
          VALUES (?, ?, ?, ?, ?, ?, 'eur', 'manuale', ?, ?, ?, ?)`)
        .bind(refundId, String(proforma.id), proforma.numero_proforma || null, lead?.id || null, `bonifico:${proforma.numero_proforma || proforma.id}`,
          importoCents, operatore, motivazione, ORIGINE_BONIFICO, STATO_RIMBORSATO),
      db.prepare(`UPDATE proforma SET status = 'REFUNDED', refunded_at = COALESCE(?, datetime('now')), refund_reason = ?, refund_id = ?,
            refunded_amount_cents = ?, updated_at = datetime('now')
          WHERE id = ? AND status = 'PAID'`)
        .bind(data.valore, motivazione, refundId, importoCents, proforma.id),
    ]
    if (await tabellaEsiste(db, 'payments')) {
      stmts.push(db.prepare(`UPDATE payments SET status = 'REFUNDED', updated_at = datetime('now') WHERE status = 'COMPLETED' AND proforma_id IN (?, ?)`)
        .bind(String(proforma.id), String(proforma.numero_proforma || '')))
    }
    if (lead?.id) {
      stmts.push(db.prepare(`UPDATE leads SET status = 'REFUNDED', updated_at = datetime('now') WHERE id = ?`).bind(lead.id))
    }

    try {
      if (typeof db.batch === 'function') await db.batch(stmts)
      else for (const s of stmts) await s.run()
    } catch (errore) {
      // vincolo UNIQUE su refund_log: un altro click ha gia' registrato il rimborso (batch annullato per intero)
      if (/UNIQUE|constraint/i.test(String(errore))) {
        const attuale = await trovaProforma(db, String(proforma.id))
        if (String(attuale?.status || '').toUpperCase() === STATO_RIMBORSATO) return rispostaGia()
      }
      throw errore
    }

    const aggiornata = await trovaProforma(db, String(proforma.id))
    return { status: 200, body: {
      success: true, creato: true, giaRimborsato: false,
      message: `Rimborso bonifico registrato (${formattaEuro(importoCents)})`,
      stato: STATO_RIMBORSATO, importo_cents: importoCents, refund_id: refundId,
      payments_aggiornati: nPagamenti, lead_aggiornato: !!lead?.id,
      proforma: riepilogoProforma(aggiornata),
    } }
  } catch (errore) {
    const msg = errore instanceof Error ? errore.message : String(errore)
    console.error('❌ [REFUND-BONIFICO] Errore registrazione:', msg)
    return { status: 500, body: { success: false, error: msg } }
  }
}
