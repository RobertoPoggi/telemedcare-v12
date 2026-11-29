/**
 * Rimborso BONIFICO (solo registrazione D1) - node:test, nessuna rete.
 * fetch e' un registratore: qualunque chiamata (Stripe incluso) fa fallire i test che dichiarano "nessuna chiamata".
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { DatabaseSync } from 'node:sqlite'

const dir = mkdtempSync(join(tmpdir(), 'rimborso-bon-'))
const src = p => resolve('src/modules', p)
writeFileSync(join(dir, 'entry.ts'), `
export * from '${src('rimborso-bonifico.ts')}'
export { eseguiRimborsoCrm, infoRimborsiLead, hooks } from '${src('stripe-refund.ts')}'
`)
execFileSync('npx', ['--yes', 'esbuild', join(dir, 'entry.ts'), '--bundle', '--format=esm', '--platform=node', '--outfile=' + join(dir, 'bundle.mjs')], { stdio: 'pipe' })
const M = await import(pathToFileURL(join(dir, 'bundle.mjs')).href)

const NUM = 'PRF202611-BON1'
const ENV = { STRIPE_SECRET_KEY: 'sk_test_finta' }

// nessuna rete, nessuna email: registratori
const rete = []
globalThis.fetch = async (u, i) => { rete.push(`${i?.method || 'GET'} ${u}`); return new Response('{}', { status: 500 }) }
const mail = []
M.hooks.emailSender = async m => { mail.push(m); return { success: true } }
const reset = () => { rete.length = 0; mail.length = 0 }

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
  const batch = async stmts => { raw.exec('BEGIN'); try { const out = stmts.map(s => s._exec()); raw.exec('COMMIT'); return out } catch (e) { raw.exec('ROLLBACK'); throw e } }
  return { raw, prepare, batch }
}

/** Proforma pagata a bonifico (nessun payment_intent_id) con riga payments COMPLETED da 1.220,00 e lead PAYMENT_RECEIVED. */
function dbBonifico({ pi = null, stato = 'PAID', conPayments = true } = {}) {
  const raw = new DatabaseSync(':memory:')
  const m = readFileSync('migrations/0031_fix_proforma_id_autoincrement.sql', 'utf8')
  const create = m.slice(m.indexOf('CREATE TABLE proforma ('))
  raw.exec(create.slice(0, create.indexOf(');') + 2))
  raw.exec('ALTER TABLE proforma ADD COLUMN payment_intent_id TEXT; ALTER TABLE proforma ADD COLUMN paid_at TEXT; ALTER TABLE proforma ADD COLUMN config_email_sent_at TEXT;')
  raw.exec(`CREATE TABLE leads (id TEXT PRIMARY KEY, status TEXT, email TEXT, nomeRichiedente TEXT, cognomeRichiedente TEXT, updated_at TEXT, iva_esente INTEGER, iva_agevolata INTEGER);
            CREATE TABLE contracts (id TEXT PRIMARY KEY, leadId TEXT, codice_contratto TEXT);
            CREATE TABLE email_logs (id INTEGER PRIMARY KEY AUTOINCREMENT, destinatario TEXT);`)
  raw.exec(`INSERT INTO leads VALUES ('L1','CONVERTED','mario@example.com','Mario','Rossi',NULL,0,0); INSERT INTO contracts VALUES ('C1','L1','CTR-1');`)
  if (conPayments) raw.exec(`CREATE TABLE payments (id TEXT PRIMARY KEY, proforma_id TEXT, importo REAL, metodo_pagamento TEXT, status TEXT, stripe_payment_intent_id TEXT, updated_at TEXT);
                             INSERT INTO payments VALUES ('PAY1','1',1220,'BONIFICO','COMPLETED',NULL,NULL);`)
  raw.exec(`INSERT INTO proforma (contract_id, leadId, numero_proforma, status, prezzo_totale, payment_intent_id, config_email_sent_at)
            VALUES ('C1','L1','${NUM}','${stato}', 1000, ${pi ? `'${pi}'` : 'NULL'}, '2026-11-20 10:00:05')`)
  return shim(raw)
}
const proforma = db => db.raw.prepare('SELECT * FROM proforma WHERE numero_proforma = ?').get(NUM)
const lead = db => db.raw.prepare("SELECT status FROM leads WHERE id='L1'").get().status
const pagamento = db => db.raw.prepare("SELECT status FROM payments WHERE id='PAY1'").get()?.status
const log = db => db.raw.prepare('SELECT * FROM refund_log ORDER BY id').all()
const registra = (db, extra = {}) => M.registraRimborsoBonifico({ db, proformaRef: NUM, motivazione: 'Cliente non soddisfatto entro 30 giorni', operatore: 'roberto', ...extra })

test('1. registrazione OK: proforma, payments e lead REFUNDED, refund_log manuale_bonifico, data_bonifico in refunded_at', async () => {
  reset(); const db = dbBonifico()
  const r = await registra(db, { dataBonifico: '2026-11-25' })
  assert.equal(r.status, 200, JSON.stringify(r.body))
  assert.equal(r.body.creato, true); assert.equal(r.body.stato, 'REFUNDED'); assert.equal(r.body.importo_cents, 122000)
  const p = proforma(db)
  assert.equal(p.status, 'REFUNDED'); assert.equal(p.refunded_at, '2026-11-25'); assert.equal(p.refund_reason, 'Cliente non soddisfatto entro 30 giorni')
  assert.equal(p.refunded_amount_cents, 122000); assert.equal(p.refund_id, `manual_bonifico_${p.id}`)
  assert.equal(pagamento(db), 'REFUNDED'); assert.equal(lead(db), 'REFUNDED')
  const l = log(db); assert.equal(l.length, 1)
  assert.equal(l[0].origine, 'manuale_bonifico'); assert.equal(l[0].operatore, 'roberto'); assert.equal(l[0].importo_cents, 122000)
  assert.equal(l[0].motivazione, 'Cliente non soddisfatto entro 30 giorni'); assert.equal(l[0].email_sent_at, null)
  assert.equal(l[0].lead_id, 'L1'); assert.equal(l[0].numero_proforma, NUM)
})

test('1b. senza data_bonifico: refunded_at = momento della registrazione; senza righe payments: importo = totale proforma IVA inclusa', async () => {
  reset(); const db = dbBonifico({ conPayments: false })
  const r = await registra(db)
  assert.equal(r.status, 200, JSON.stringify(r.body))
  assert.ok(proforma(db).refunded_at && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(proforma(db).refunded_at))
  assert.equal(proforma(db).refunded_amount_cents, 122000, '1000 + IVA 22%')
  assert.equal(lead(db), 'REFUNDED')
})

test('2. doppio click SEQUENZIALE: la seconda risposta e\' lo stato attuale, nessuna riscrittura', async () => {
  reset(); const db = dbBonifico()
  const a = await registra(db, { dataBonifico: '2026-11-25' })
  const prima = JSON.stringify([proforma(db), log(db), pagamento(db), lead(db)])
  const b = await registra(db, { dataBonifico: '2026-11-28', motivazione: 'altra motivazione' })
  assert.equal(a.body.creato, true); assert.equal(b.status, 200); assert.equal(b.body.creato, false); assert.equal(b.body.giaRimborsato, true)
  assert.equal(JSON.stringify([proforma(db), log(db), pagamento(db), lead(db)]), prima, 'nulla riscritto (data e motivazione originali)')
  assert.equal(proforma(db).refunded_at, '2026-11-25')
})

test('2b. doppio click CONCORRENTE: un solo refund_log, entrambe le risposte 200, stato coerente', async () => {
  reset(); const db = dbBonifico()
  const [a, b] = await Promise.all([registra(db), registra(db)])
  assert.equal(a.status, 200, JSON.stringify(a.body)); assert.equal(b.status, 200, JSON.stringify(b.body))
  assert.equal([a, b].filter(x => x.body.creato).length, 1)
  assert.equal(log(db).length, 1); assert.equal(proforma(db).status, 'REFUNDED'); assert.equal(pagamento(db), 'REFUNDED'); assert.equal(lead(db), 'REFUNDED')
})

test('3. proforma pagata con CARTA (ha payment_intent_id): 400 con suggerimento della rotta carta, niente toccato', async () => {
  reset(); const db = dbBonifico({ pi: 'pi_live_1' })
  const dati = () => JSON.stringify([proforma(db).status, lead(db), pagamento(db)])
  const prima = dati()
  const r = await registra(db)
  assert.equal(r.status, 400); assert.match(r.body.error, /carta/i); assert.match(r.body.suggerimento, /\/refund$/)
  assert.equal(dati(), prima); assert.equal(log(db).length, 0); assert.equal(rete.length, 0)
})

test('3b. la rotta carta su una proforma bonifico suggerisce la rotta manual-refund', async () => {
  reset(); const db = dbBonifico()
  const r = await M.eseguiRimborsoCrm({ db, env: ENV, proformaRef: NUM, motivazione: 'x', operatore: 'r' })
  assert.equal(r.status, 400); assert.match(r.body.error, /bonifico/); assert.match(r.body.suggerimento, /manual-refund/)
  assert.equal(rete.length, 0); assert.equal(proforma(db).status, 'PAID')
})

test('4. NESSUNA chiamata di rete (Stripe incluso), NESSUNA email, nessun email_logs, config_email_sent_at intatto', async () => {
  reset(); const db = dbBonifico()
  const cfg = proforma(db).config_email_sent_at
  await registra(db, { dataBonifico: '2026-11-25' }); await registra(db)
  assert.equal(rete.length, 0, 'nessun fetch: ' + rete.join(','))
  assert.equal(mail.length, 0)
  assert.equal(db.raw.prepare('SELECT COUNT(*) AS n FROM email_logs').get().n, 0)
  assert.equal(proforma(db).config_email_sent_at, cfg)
})

test('5. validazioni: motivazione, importo non ammesso, data_bonifico (formato/futuro/calendario), 404, proforma non pagata 409', async () => {
  reset(); const db = dbBonifico()
  for (const m of [undefined, '', '   ']) assert.equal((await registra(db, { motivazione: m })).status, 400)
  const imp = await registra(db, { importo: 5000 }); assert.equal(imp.status, 400); assert.match(imp.body.error, /sempre totale/)
  for (const d of ['25/11/2026', '2026-13-01', '2026-02-30', 'ieri', '2019-05-01', '2099-01-01']) assert.equal((await registra(db, { dataBonifico: d })).status, 400, d)
  assert.equal((await M.registraRimborsoBonifico({ db, proformaRef: 'NON-ESISTE', motivazione: 'x', operatore: 'r' })).status, 404)
  assert.equal((await registra(dbBonifico({ stato: 'SENT' }))).status, 409)
  assert.equal(proforma(db).status, 'PAID'); assert.equal(log(db).length, 0); assert.equal(lead(db), 'CONVERTED')
  // formati ammessi
  assert.equal((await registra(dbBonifico(), { dataBonifico: '2026-11-25 14:30' })).status, 200)
})

test('6. ATOMICITA\': se una scrittura fallisce a meta\', nessun record cambia (rollback del batch)', async () => {
  reset(); const db = dbBonifico()
  db.raw.exec('DROP TABLE leads; CREATE TABLE leads (id TEXT PRIMARY KEY, email TEXT, nomeRichiedente TEXT, cognomeRichiedente TEXT, updated_at TEXT, iva_esente INTEGER, iva_agevolata INTEGER); INSERT INTO leads VALUES (\'L1\',\'mario@example.com\',\'Mario\',\'Rossi\',NULL,0,0);')
  const r = await registra(db)
  assert.equal(r.status, 500)
  assert.equal(proforma(db).status, 'PAID'); assert.equal(pagamento(db), 'COMPLETED'); assert.equal(log(db).length, 0)
})

test('7. pannello: info lead -> rimborsabile_bonifico prima, REFUNDED con riga manuale_bonifico dopo; la carta non e\' offerta come bonifico', async () => {
  reset(); const db = dbBonifico()
  const prima = (await M.infoRimborsiLead(db, 'L1')).body.proforma[0]
  assert.equal(prima.rimborsabile_bonifico, true); assert.equal(prima.rimborsabile, false); assert.equal(prima.pagata_con_carta, false)
  await registra(db, { dataBonifico: '2026-11-25' })
  const dopo = (await M.infoRimborsiLead(db, 'L1')).body.proforma[0]
  assert.equal(dopo.status, 'REFUNDED'); assert.equal(dopo.rimborsabile_bonifico, false)
  assert.equal(dopo.rimborsi.length, 1); assert.equal(dopo.rimborsi[0].origine, 'manuale_bonifico'); assert.equal(dopo.refunded_at, '2026-11-25')
  const carta = (await M.infoRimborsiLead(dbBonifico({ pi: 'pi_1' }), 'L1')).body.proforma[0]
  assert.equal(carta.rimborsabile_bonifico, false); assert.equal(carta.rimborsabile, true)
})
