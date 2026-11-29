/**
 * Rimborso carta ("soddisfatto o rimborsato" 30 giorni) - node:test, nessuna rete, nessuna chiave reale.
 * Stripe e' un finto con stato (rimborsi, addebito, ultime 4 cifre); D1 e' SQLite con lo schema di produzione
 * (proforma migration 0031, SENZA colonne di pagamento: le crea il guard) + shim D1 con batch transazionale.
 *
 * Scenari: 1 rimborso totale dal CRM; 2 parziale + secondo fino a chiusura; 3 doppio click = una chiamata Stripe;
 * 4 Dashboard-first via webhook charge.refunded firmato; 5 bonifico = 400 senza toccare nulla; 6 invarianti
 * (config email, email_logs, nessuna regressione sul flusso di pagamento).
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHmac } from 'node:crypto'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { DatabaseSync } from 'node:sqlite'

const dir = mkdtempSync(join(tmpdir(), 'stripe-refund-'))
const src = p => resolve('src/modules', p)
// un solo bundle: route + handler + rimborso condividono le stesse istanze (hook email compreso)
writeFileSync(join(dir, 'entry.ts'), `
export * from '${src('stripe-refund.ts')}'
export { handleStripeWebhook } from '${src('stripe-webhook-route.ts')}'
export { StripeWebhookHandler } from '${src('stripe-webhook-handler.ts')}'
export { createStripeService } from '${src('stripe-service.ts')}'
`)
execFileSync('npx', ['--yes', 'esbuild', join(dir, 'entry.ts'), '--bundle', '--format=esm', '--platform=node', '--outfile=' + join(dir, 'bundle.mjs')], { stdio: 'pipe' })
const M = await import(pathToFileURL(join(dir, 'bundle.mjs')).href)

const NUM = 'PRF202611-57YV'
const PI = 'pi_live_1'
const ENV = { STRIPE_SECRET_KEY: 'sk_test_finta', STRIPE_WEBHOOK_SECRET: 'whsec_test_finto' }

// ---------------- DB ----------------
function dbPronto({ conPayments = true, pi = PI, stato = 'PAID', conColonne = false } = {}) {
  const raw = new DatabaseSync(':memory:')
  const m = readFileSync('migrations/0031_fix_proforma_id_autoincrement.sql', 'utf8')
  const create = m.slice(m.indexOf('CREATE TABLE proforma ('))
  raw.exec(create.slice(0, create.indexOf(');') + 2))
  if (conColonne) raw.exec('ALTER TABLE proforma ADD COLUMN payment_intent_id TEXT; ALTER TABLE proforma ADD COLUMN paid_at TEXT; ALTER TABLE proforma ADD COLUMN stripe_payment_link TEXT; ALTER TABLE proforma ADD COLUMN config_email_sent_at TEXT;')
  raw.exec(`CREATE TABLE leads (id TEXT PRIMARY KEY, status TEXT, email TEXT, nomeRichiedente TEXT, cognomeRichiedente TEXT, updated_at TEXT);
            CREATE TABLE contracts (id TEXT PRIMARY KEY, leadId TEXT, codice_contratto TEXT);
            CREATE TABLE email_logs (id INTEGER PRIMARY KEY AUTOINCREMENT, destinatario TEXT, oggetto TEXT);`)
  raw.exec(readFileSync('migrations/0109_create_stripe_webhook_events.sql', 'utf8'))
  raw.exec(`INSERT INTO leads VALUES ('L1','PAYMENT_COMPLETED','mario@example.com','Mario','Rossi',NULL);
            INSERT INTO contracts VALUES ('C1','L1','CTR-2026-001');`)
  if (conPayments) raw.exec(`CREATE TABLE payments (id TEXT PRIMARY KEY, proforma_id TEXT, stripe_payment_intent_id TEXT, status TEXT, updated_at TEXT);`)
  const db = shim(raw)
  // guard come in produzione: la proforma pagata a carta ha le colonne scritte dal webhook
  raw.exec(conColonne ? '' : 'ALTER TABLE proforma ADD COLUMN payment_intent_id TEXT; ALTER TABLE proforma ADD COLUMN paid_at TEXT; ALTER TABLE proforma ADD COLUMN config_email_sent_at TEXT;')
  raw.exec(`INSERT INTO proforma (contract_id, leadId, numero_proforma, status, prezzo_totale, payment_intent_id, paid_at, config_email_sent_at)
            VALUES ('C1','L1','${NUM}','${stato}', 1000, ${pi ? `'${pi}'` : 'NULL'}, '2026-11-20 10:00:00', '2026-11-20 10:00:05')`)
  if (conPayments && pi) raw.exec(`INSERT INTO payments VALUES ('PAY1','1','${pi}','COMPLETED',NULL)`)
  return db
}
function shim(raw) {
  const prepare = sql => {
    let a = []
    const o = {
      bind: (...x) => { a = x; return o },
      first: async () => raw.prepare(sql).get(...a) ?? null,
      all: async () => ({ results: raw.prepare(sql).all(...a) }),
      run: async () => { const r = raw.prepare(sql).run(...a); return { success: true, meta: { last_row_id: Number(r.lastInsertRowid), changes: Number(r.changes) } } },
      _exec: () => raw.prepare(sql).run(...a),
    }
    return o
  }
  const batch = async stmts => { // atomico come D1: tutto o niente
    raw.exec('BEGIN')
    try { const out = stmts.map(s => s._exec()); raw.exec('COMMIT'); return out } catch (e) { raw.exec('ROLLBACK'); throw e }
  }
  return { raw, prepare, batch }
}
const proforma = db => db.raw.prepare('SELECT * FROM proforma WHERE numero_proforma = ?').get(NUM)
const lead = db => db.raw.prepare("SELECT status FROM leads WHERE id='L1'").get().status
const pagamento = db => db.raw.prepare("SELECT status FROM payments WHERE id='PAY1'").get()?.status
const log = db => db.raw.prepare('SELECT * FROM refund_log ORDER BY id').all()

// ---------------- Stripe finto con stato ----------------
function stripeFinto({ importo = 100000, last4 = '4242', rimborsi = [] } = {}) {
  const s = { importo, last4, rimborsi: [...rimborsi], creazioni: [], chiamate: [], idem: new Map(), seq: 0 }
  s.rimborsato = () => s.rimborsi.filter(r => r.status !== 'failed').reduce((t, r) => t + r.amount, 0)
  s.charge = () => ({ id: 'ch_1', amount: s.importo, amount_refunded: s.rimborsato(), currency: 'eur', payment_intent: PI, payment_method_details: { card: { last4: s.last4 } }, refunds: { data: [...s.rimborsi].reverse() } })
  const originale = globalThis.fetch
  globalThis.fetch = async (url, init = {}) => {
    const u = new URL(String(url)); const metodo = init.method || 'GET'
    s.chiamate.push(`${metodo} ${u.pathname}`)
    const json = (o, st = 200) => new Response(JSON.stringify(o), { status: st })
    if (metodo === 'GET' && u.pathname === `/v1/payment_intents/${PI}`) return json({ id: PI, amount: s.importo, currency: 'eur', latest_charge: s.charge() })
    if (metodo === 'GET' && u.pathname === '/v1/refunds') return json({ data: [...s.rimborsi].reverse() })
    if (metodo === 'POST' && u.pathname === '/v1/refunds') {
      const p = new URLSearchParams(init.body)
      const chiave = init.headers?.['Idempotency-Key']
      if (chiave && s.idem.has(chiave)) return json(s.idem.get(chiave))
      const amount = Number(p.get('amount') || s.importo - s.rimborsato())
      if (amount > s.importo - s.rimborsato()) return json({ error: { message: 'Refund amount is greater than unrefunded amount on charge' } }, 400)
      const r = { id: `re_${++s.seq}`, amount, currency: 'eur', status: 'succeeded', payment_intent: p.get('payment_intent'), reason: p.get('reason'), metadata: Object.fromEntries([...p].filter(([k]) => k.startsWith('metadata[')).map(([k, v]) => [k.slice(9, -1), v])) }
      s.rimborsi.push(r); s.creazioni.push({ body: p, headers: init.headers })
      if (chiave) s.idem.set(chiave, r)
      return json(r)
    }
    return json({ error: { message: 'non previsto: ' + metodo + ' ' + u.pathname } }, 404)
  }
  s.chiudi = () => { globalThis.fetch = originale }
  return s
}

// ---------------- email: registratore (nessuna rete) ----------------
const mail = []
let esitoMail = { success: true }
M.hooks.emailSender = async msg => { mail.push(msg); return esitoMail }
const reset = () => { mail.length = 0; esitoMail = { success: true } }

const rimborsa = (db, extra = {}) => M.eseguiRimborsoCrm({ db, env: ENV, proformaRef: NUM, motivazione: 'Cliente non soddisfatto entro 30 giorni', operatore: 'roberto', ...extra })

// ============================================================================
// 1. Rimborso totale dal CRM
// ============================================================================
test('1. rimborso TOTALE dal CRM: proforma/payments/lead REFUNDED, refund id salvato, email una sola volta', async () => {
  reset(); const s = stripeFinto(); const db = dbPronto()
  try {
    const r = await rimborsa(db)
    assert.equal(r.status, 200, JSON.stringify(r.body))
    assert.equal(r.body.creato, true); assert.equal(r.body.stato, 'REFUNDED'); assert.equal(r.body.refund.id, 're_1')
    // una sola POST /v1/refunds, con payment_intent preso dalla proforma e importo = residuo
    assert.equal(s.creazioni.length, 1)
    assert.equal(s.creazioni[0].body.get('payment_intent'), PI); assert.equal(s.creazioni[0].body.get('amount'), '100000')
    assert.match(s.creazioni[0].headers.Authorization, /^Bearer sk_test_/)
    assert.ok(s.creazioni[0].headers['Idempotency-Key'])
    // D1
    const p = proforma(db)
    assert.equal(p.status, 'REFUNDED'); assert.ok(p.refunded_at); assert.equal(p.refund_id, 're_1')
    assert.equal(p.refund_reason, 'Cliente non soddisfatto entro 30 giorni'); assert.equal(p.refunded_amount_cents, 100000)
    assert.equal(pagamento(db), 'REFUNDED'); assert.equal(lead(db), 'REFUNDED')
    // log operazione
    const l = log(db); assert.equal(l.length, 1)
    assert.deepEqual([l[0].refund_id, l[0].importo_cents, l[0].operatore, l[0].origine, l[0].payment_intent_id], ['re_1', 100000, 'roberto', 'crm', PI])
    assert.equal(l[0].motivazione, 'Cliente non soddisfatto entro 30 giorni'); assert.ok(l[0].email_sent_at)
    // email: importo, carta mascherata, tempi, numero proforma
    assert.equal(mail.length, 1); assert.equal(mail[0].to, 'mario@example.com')
    for (const t of ['1.000,00', '4242', '5-10 giorni lavorativi', NUM]) assert.ok(mail[0].text.includes(t) && mail[0].html.includes(t.replace(/^4242$/, '4242')), t)
    assert.ok(!/\d{4}\s?\d{4}\s?\d{4}\s?\d{4}/.test(mail[0].text), 'mai il numero carta intero')
  } finally { s.chiudi() }
})

// ============================================================================
// 2. Rimborso parziale + secondo fino a chiusura
// ============================================================================
test('2. rimborso PARZIALE -> PARTIALLY_REFUNDED (payments/lead invariati), secondo rimborso fino a chiusura -> REFUNDED', async () => {
  reset(); const s = stripeFinto(); const db = dbPronto()
  try {
    const r1 = await rimborsa(db, { importo: 30000 })
    assert.equal(r1.status, 200, JSON.stringify(r1.body)); assert.equal(r1.body.stato, 'PARTIALLY_REFUNDED'); assert.equal(r1.body.residuo_cents, 70000)
    assert.equal(proforma(db).status, 'PARTIALLY_REFUNDED'); assert.equal(proforma(db).refunded_amount_cents, 30000)
    assert.equal(pagamento(db), 'COMPLETED', 'con rimborso parziale il pagamento resta completato')
    assert.equal(lead(db), 'PAYMENT_COMPLETED', 'con rimborso parziale il lead resta cliente')
    assert.match(mail[0].subject, /parziale/i)

    // oltre il residuo: rifiutato prima di chiamare Stripe
    const troppo = await rimborsa(db, { importo: 70001 })
    assert.equal(troppo.status, 400); assert.equal(s.creazioni.length, 1)

    // secondo rimborso (senza importo = tutto il residuo) -> chiusura
    const r2 = await rimborsa(db)
    assert.equal(r2.status, 200, JSON.stringify(r2.body)); assert.equal(r2.body.stato, 'REFUNDED'); assert.equal(r2.body.refund.amount, 70000)
    assert.equal(s.creazioni.length, 2)
    assert.equal(proforma(db).status, 'REFUNDED'); assert.equal(proforma(db).refunded_amount_cents, 100000); assert.equal(proforma(db).refund_id, 're_2')
    assert.equal(pagamento(db), 'REFUNDED'); assert.equal(lead(db), 'REFUNDED')
    assert.deepEqual(log(db).map(x => [x.refund_id, x.importo_cents]), [['re_1', 30000], ['re_2', 70000]])
    assert.equal(mail.length, 2, 'una email per refund id')
  } finally { s.chiudi() }
})

// ============================================================================
// 3. Doppio click / doppia chiamata
// ============================================================================
test('3. doppia chiamata (sequenziale): UNA sola POST a Stripe, la seconda risponde con lo stato attuale', async () => {
  reset(); const s = stripeFinto(); const db = dbPronto()
  try {
    const a = await rimborsa(db); const b = await rimborsa(db)
    assert.equal(a.status, 200); assert.equal(b.status, 200)
    assert.equal(a.body.creato, true); assert.equal(b.body.creato, false); assert.equal(b.body.giaRimborsato, true)
    assert.equal(b.body.proforma.status, 'REFUNDED'); assert.equal(b.body.proforma.refund_id, 're_1')
    assert.equal(s.chiamate.filter(c => c === 'POST /v1/refunds').length, 1)
    assert.equal(log(db).length, 1); assert.equal(mail.length, 1)
  } finally { s.chiudi() }
})

test('3b. doppio click CONCORRENTE: un solo rimborso su Stripe (Idempotency-Key) e una sola email', async () => {
  reset(); const s = stripeFinto(); const db = dbPronto()
  try {
    const [a, b] = await Promise.all([rimborsa(db), rimborsa(db)])
    assert.equal(a.status, 200, JSON.stringify(a.body)); assert.equal(b.status, 200, JSON.stringify(b.body))
    assert.equal(s.rimborsi.length, 1, 'un solo rimborso reale')
    const chiavi = new Set(s.creazioni.map(c => c.headers['Idempotency-Key'])); assert.equal(chiavi.size, 1)
    assert.equal(log(db).length, 1); assert.equal(mail.length, 1); assert.equal(proforma(db).status, 'REFUNDED')
  } finally { s.chiudi() }
})

test('3c. rimborso totale gia\' presente su Stripe (fatto dalla Dashboard) e D1 ancora PAID: nessuna POST, D1 riallineata', async () => {
  reset(); const s = stripeFinto({ rimborsi: [{ id: 're_dash', amount: 100000, currency: 'eur', status: 'succeeded' }] }); const db = dbPronto()
  try {
    const r = await rimborsa(db)
    assert.equal(r.status, 200); assert.equal(r.body.creato, false); assert.equal(r.body.giaRimborsato, true)
    assert.equal(s.chiamate.filter(c => c === 'POST /v1/refunds').length, 0)
    assert.equal(proforma(db).status, 'REFUNDED'); assert.equal(lead(db), 'REFUNDED'); assert.equal(pagamento(db), 'REFUNDED')
  } finally { s.chiudi() }
})

// ============================================================================
// 4. Dashboard-first: webhook charge.refunded
// ============================================================================
function firma(payload, segreto = ENV.STRIPE_WEBHOOK_SECRET) {
  const t = Math.floor(Date.now() / 1000)
  return `t=${t},v1=${createHmac('sha256', segreto).update(`${t}.${payload}`).digest('hex')}`
}
const consegna = async (db, charge, id = 'evt_ref_1') => {
  const raw = JSON.stringify({ id, type: 'charge.refunded', livemode: false, created: 0, data: { object: charge } })
  return M.handleStripeWebhook(raw, firma(raw), ENV, db)
}

test('4. Dashboard-first: rimborso TOTALE a mano su Stripe -> webhook charge.refunded -> D1 aggiornata senza CRM, email una sola volta', async () => {
  reset(); const s = stripeFinto(); const db = dbPronto()
  try {
    s.rimborsi.push({ id: 're_dash', amount: 100000, currency: 'eur', status: 'succeeded', reason: 'requested_by_customer', metadata: {} })
    const r = await consegna(db, s.charge())
    assert.equal(r.status, 200, JSON.stringify(r.body)); assert.equal(r.body.success, true)
    assert.equal(proforma(db).status, 'REFUNDED'); assert.equal(proforma(db).refund_id, 're_dash'); assert.ok(proforma(db).refunded_at)
    assert.equal(pagamento(db), 'REFUNDED'); assert.equal(lead(db), 'REFUNDED')
    assert.equal(log(db)[0].origine, 'stripe_dashboard'); assert.equal(log(db)[0].operatore, 'stripe_dashboard')
    assert.equal(mail.length, 1); assert.ok(mail[0].text.includes('4242'))
    // stessa consegna ripetuta da Stripe: nulla cambia, nessuna seconda email
    const r2 = await consegna(db, s.charge())
    assert.equal(r2.status, 200); assert.equal(log(db).length, 1); assert.equal(mail.length, 1)
    assert.match(r2.body.message, /gia' allineata/)
  } finally { s.chiudi() }
})

test('4b. Dashboard-first PARZIALE: charge.refunded con amount_refunded < amount -> PARTIALLY_REFUNDED, poi secondo rimborso -> REFUNDED', async () => {
  reset(); const s = stripeFinto(); const db = dbPronto()
  try {
    s.rimborsi.push({ id: 're_d1', amount: 25000, currency: 'eur', status: 'succeeded' })
    await consegna(db, s.charge(), 'evt_a')
    assert.equal(proforma(db).status, 'PARTIALLY_REFUNDED'); assert.equal(proforma(db).refunded_amount_cents, 25000)
    assert.equal(lead(db), 'PAYMENT_COMPLETED'); assert.equal(pagamento(db), 'COMPLETED')
    s.rimborsi.push({ id: 're_d2', amount: 75000, currency: 'eur', status: 'succeeded' })
    await consegna(db, s.charge(), 'evt_b')
    assert.equal(proforma(db).status, 'REFUNDED'); assert.equal(proforma(db).refunded_amount_cents, 100000)
    assert.equal(lead(db), 'REFUNDED'); assert.equal(pagamento(db), 'REFUNDED')
    assert.deepEqual(log(db).map(x => x.refund_id), ['re_d1', 're_d2']); assert.equal(mail.length, 2)
  } finally { s.chiudi() }
})

test('4c. CRM-first poi webhook: il webhook dello stesso rimborso non cambia nulla e non rimanda l\'email', async () => {
  reset(); const s = stripeFinto(); const db = dbPronto()
  try {
    await rimborsa(db); assert.equal(mail.length, 1)
    const prima = JSON.stringify([proforma(db), log(db)])
    const r = await consegna(db, s.charge())
    assert.equal(r.status, 200); assert.match(r.body.message, /gia' allineata/)
    assert.equal(JSON.stringify([proforma(db), log(db)]), prima); assert.equal(mail.length, 1)
  } finally { s.chiudi() }
})

test('4d. webhook charge.refunded: proforma sconosciuta o payment_intent assente -> 200 senza toccare nulla; firma non valida -> 400', async () => {
  reset(); const s = stripeFinto(); const db = dbPronto()
  try {
    const r = await consegna(db, { ...s.charge(), payment_intent: 'pi_altro' })
    assert.equal(r.status, 200); assert.equal(proforma(db).status, 'PAID'); assert.equal(log(db).length, 0)
    const raw = JSON.stringify({ id: 'e', type: 'charge.refunded', data: { object: s.charge() } })
    const x = await M.handleStripeWebhook(raw, firma(raw, 'whsec_sbagliato'), ENV, db)
    assert.equal(x.status, 400); assert.equal(proforma(db).status, 'PAID')
  } finally { s.chiudi() }
})

// ============================================================================
// 5. Bonifico
// ============================================================================
test('5. bonifico (nessun payment_intent_id): 400 con messaggio chiaro, nessuna chiamata Stripe, niente toccato', async () => {
  reset(); const s = stripeFinto(); const db = dbPronto({ pi: null, conPayments: true })
  try {
    // dati di business (il guard di schema puo' solo AGGIUNGERE colonne nullable, mai cambiare valori)
    const dati = () => JSON.stringify([proforma(db).status, proforma(db).payment_intent_id, proforma(db).paid_at, proforma(db).config_email_sent_at, lead(db), pagamento(db)])
    const prima = dati()
    const r = await rimborsa(db)
    assert.equal(r.status, 400); assert.equal(r.body.error, 'Rimborso carta non applicabile: pagamento via bonifico')
    assert.equal(s.chiamate.length, 0); assert.equal(dati(), prima)
    assert.equal(log(db).length, 0); assert.equal(mail.length, 0)
  } finally { s.chiudi() }
})

// ============================================================================
// Validazioni e invarianti
// ============================================================================
test('validazioni: motivazione obbligatoria, importo non valido, proforma inesistente/non pagata; nessuna chiamata Stripe', async () => {
  reset(); const s = stripeFinto(); const db = dbPronto()
  try {
    for (const m of [undefined, '', '   ']) assert.equal((await rimborsa(db, { motivazione: m })).status, 400)
    for (const i of [0, -5, 12.5, 'abc']) assert.equal((await rimborsa(db, { importo: i })).status, 400, String(i))
    assert.equal((await M.eseguiRimborsoCrm({ db, env: ENV, proformaRef: 'NON-ESISTE', motivazione: 'x', operatore: 'r' })).status, 404)
    const nonPagata = dbPronto({ stato: 'SENT' })
    assert.equal((await rimborsa(nonPagata)).status, 409)
    assert.equal(s.chiamate.length, 0); assert.equal(proforma(db).status, 'PAID')
  } finally { s.chiudi() }
})

test('errore Stripe (rifiuto): D1 invariata, nessuna email, risposta 502', async () => {
  reset(); const s = stripeFinto({ importo: 100000 }); const db = dbPronto()
  try {
    s.rimborsi.push({ id: 're_x', amount: 1, status: 'failed' }) // un rimborso fallito non conta
    const orig = globalThis.fetch
    globalThis.fetch = async (u, i) => (i?.method === 'POST' ? new Response(JSON.stringify({ error: { message: 'charge_already_refunded' } }), { status: 400 }) : orig(u, i))
    const r = await rimborsa(db)
    globalThis.fetch = orig
    assert.equal(r.status, 502); assert.match(r.body.error, /Stripe API/)
    assert.equal(proforma(db).status, 'PAID'); assert.equal(lead(db), 'PAYMENT_COMPLETED'); assert.equal(log(db).length, 0); assert.equal(mail.length, 0)
  } finally { s.chiudi() }
})

test('email: invio fallito -> marcatore rilasciato (nessuna perdita), il webhook successivo la rimanda UNA volta', async () => {
  reset(); const s = stripeFinto(); const db = dbPronto()
  try {
    esitoMail = { success: false, error: 'provider giu' }
    const r = await rimborsa(db)
    assert.equal(r.status, 200); assert.equal(r.body.emailInviata, false); assert.equal(log(db)[0].email_sent_at, null)
    assert.equal(proforma(db).status, 'REFUNDED', 'lo stato D1 non dipende dall\'email')
    esitoMail = { success: true }; mail.length = 0
    await consegna(db, s.charge()); await consegna(db, s.charge(), 'evt_2')
    assert.equal(mail.length, 1); assert.ok(log(db)[0].email_sent_at)
  } finally { s.chiudi() }
})

test('INVARIANTI: il rimborso non tocca config_email_sent_at, ne\' email_logs, ne\' l\'email di configurazione', async () => {
  reset(); const s = stripeFinto(); const db = dbPronto()
  let configInviata = 0
  M.StripeWebhookHandler.emailConfigSender = async () => { configInviata++; return { success: true } }
  try {
    const prima = proforma(db).config_email_sent_at
    await rimborsa(db); await consegna(db, s.charge())
    assert.equal(proforma(db).config_email_sent_at, prima)
    assert.equal(db.raw.prepare('SELECT COUNT(*) AS n FROM email_logs').get().n, 0)
    assert.equal(configInviata, 0)
    const dopo = JSON.stringify(db.raw.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map(t => t.name).sort())
    assert.ok(dopo.includes('refund_log')); assert.ok(!dopo.includes('proformas'))
  } finally { M.StripeWebhookHandler.emailConfigSender = null; s.chiudi() }
})

test('SCHEMA: su produzione (proforma senza colonne di pagamento/rimborso) il guard le crea una sola volta, refund_log idempotente', async () => {
  const raw = new DatabaseSync(':memory:')
  const m = readFileSync('migrations/0031_fix_proforma_id_autoincrement.sql', 'utf8')
  raw.exec(m.slice(m.indexOf('CREATE TABLE proforma ('), m.indexOf(');', m.indexOf('CREATE TABLE proforma (')) + 2))
  const db = shim(raw)
  await M.assicuraSchemaRimborso(db); await M.assicuraSchemaRimborso(db)
  const cols = raw.prepare('PRAGMA table_info(proforma)').all().map(c => c.name)
  for (const n of ['payment_intent_id', 'paid_at', 'config_email_sent_at', 'refunded_at', 'refund_reason', 'refund_id', 'refunded_amount_cents']) assert.equal(cols.filter(c => c === n).length, 1, n)
  assert.ok(raw.prepare("SELECT 1 FROM sqlite_master WHERE name='refund_log'").get())
})

test('ATOMICITA\': se una scrittura D1 fallisce a meta\', il batch annulla tutto (nessuno stato a meta\')', async () => {
  reset(); const s = stripeFinto(); const db = dbPronto()
  try {
    db.raw.exec('DROP TABLE leads') // il lead non c'e': UPDATE leads falliscono -> batch in rollback
    db.raw.exec(`CREATE TABLE leads (id TEXT PRIMARY KEY, email TEXT, nomeRichiedente TEXT, cognomeRichiedente TEXT, updated_at TEXT); INSERT INTO leads VALUES ('L1','mario@example.com','Mario','Rossi',NULL);`)
    const r = await rimborsa(db) // senza colonna status su leads: l'UPDATE leads fallisce
    assert.equal(r.status, 500)
    assert.equal(proforma(db).status, 'PAID'); assert.equal(pagamento(db), 'COMPLETED'); assert.equal(log(db).length, 0)
  } finally { s.chiudi() }
})
