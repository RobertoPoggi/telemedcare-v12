/**
 * Test import misure SiDLY dopo sostituzione del braccialetto (nessuna chiamata reale: fetch simulato).
 * Copre: ripiego /stats con user_id e con l'IMEI indicato da SiDLY, nessun ripiego per braccialetti precedenti / 5xx / user_id ignoto,
 * registrazione della sostituzione (idempotente, solo DB del CRM) e diagnosi in sola lettura.
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const dir = mkdtempSync(join(tmpdir(), 'sidly-sost-'))
execFileSync('npx', ['--yes', 'esbuild', 'src/modules/sidly-telemetria.ts', '--bundle', '--format=esm', '--platform=node', '--outfile=' + join(dir, 'tel.mjs')], { stdio: 'pipe' })
execFileSync('npx', ['--yes', 'esbuild', 'src/modules/sidly-sync.ts', '--bundle', '--format=esm', '--platform=node', '--outfile=' + join(dir, 'sync.mjs')], { stdio: 'pipe' })
const T = await import(pathToFileURL(join(dir, 'tel.mjs')).href)
const S = await import(pathToFileURL(join(dir, 'sync.mjs')).href)

const NUOVO = '868298061177995', VECCHIO = '868298060000001', UID = '116494'
const ENV = { SIDLY_USER: 'u', SIDLY_PASSWORD: 'p', SIDLY_BASE_URL: 'https://sidly.test' }
const stats = { pulse: { chart: [{ x: 1760000000, y: 70 }, { x: 1760000600, y: 72 }] } }

/** fetch simulato: routes = { 'GET /path-prefix': [status, json] } (prima corrispondenza piu' lunga); registra le chiamate. */
function fakeFetch(routes) {
  const calls = []
  const f = async (url, init) => {
    const path = url.replace('https://sidly.test', '')
    const method = init?.method || 'GET'
    calls.push(`${method} ${path.split('?')[0]}`)
    if (path === '/user/login') return { status: 200, text: async () => JSON.stringify({ data: { authentication_token: 'tok' } }), headers: { get: () => null } }
    const k = Object.keys(routes).filter(r => `${method} ${path}`.startsWith(r)).sort((a, b) => b.length - a.length)[0]
    const [status, json] = k ? routes[k] : [404, { message: 'not found' }]
    return { status, text: async () => JSON.stringify(json), headers: { get: () => null } }
  }
  f.calls = calls
  return f
}
const client = (f) => new S.SidlyClient(ENV, f)
/** DB finto: risponde per sottostringa di SQL; registra batch/run. */
function fakeDb({ uid = UID, stato = null } = {}) {
  const log = { batch: [], run: [] }
  const mk = (sql) => ({ bind: (...b) => ({ sql, b, first: async () => (/FROM sidly_sync/.test(sql) ? (uid ? { sidly_user_id: uid } : null) : /FROM sidly_stato/.test(sql) ? stato : null), all: async () => ({ results: [] }), run: async () => { log.run.push({ sql, b }); return {} } }), run: async () => { log.run.push({ sql }); return {} } })
  return { log, prepare: mk, batch: async (st) => { log.batch.push(st.map(s => ({ sql: s.sql, b: s.b }))); return [] } }
}
const A = { assistito_id: 7, imei: NUOVO, nome: 'Test' }
const Q = 'fromDate=2026-10-09+00%3A00%3A00&toDate=2026-10-15+23%3A59%3A59'

test('IMEI accessibile: nessun ripiego', async () => {
  const f = fakeFetch({ [`GET /patient/${NUOVO}/stats`]: [200, stats] })
  const r = await T.leggiStats(client(f), fakeDb(), A, Q)
  assert.equal(r.status, 200); assert.equal(r.via, 'imei'); assert.equal(r.tentativi.length, 1)
})

test('IMEI 403 + user_id 200: ripiego sul user_id, misure attribuite all\'IMEI del CRM', async () => {
  const f = fakeFetch({ [`GET /patient/${NUOVO}/stats`]: [403, { message: 'denied' }], [`GET /patient/${UID}/stats`]: [200, stats] })
  const r = await T.leggiStats(client(f), fakeDb(), A, Q)
  assert.equal(r.status, 200); assert.equal(r.via, 'user_id')
  const p = T.parseStats(r.json, A.imei)
  assert.equal(p.righe.length, 2); assert.ok(p.righe.every(x => x.imei === NUOVO))
})

test('IMEI 404 + user_id 404 + SiDLY indica un altro IMEI: ripiego su quello', async () => {
  const f = fakeFetch({ [`GET /patient/${NUOVO}/stats`]: [404, {}], [`GET /patient/${UID}/stats`]: [404, {}], [`GET /patient/${UID}`]: [200, { data: { imei: VECCHIO, user_id: UID } }], [`GET /patient/${VECCHIO}/stats`]: [200, stats] })
  const r = await T.leggiStats(client(f), fakeDb(), A, Q)
  assert.equal(r.status, 200); assert.equal(r.via, 'imei_sidly')
})

test('nessun ripiego: braccialetto precedente, errore 5xx, user_id ignoto', async () => {
  const f1 = fakeFetch({ [`GET /patient/${NUOVO}/stats`]: [403, {}] })
  const r1 = await T.leggiStats(client(f1), fakeDb(), { ...A, precedente: true }, Q)
  // il client ripete una volta la stessa chiamata su 403 (nuovo login): quello che conta e' che non parta nessun ripiego sul user_id
  assert.equal(r1.status, 403); assert.ok(!f1.calls.some(c => c.includes(`/patient/${UID}`)), 'nessun ripiego per il braccialetto precedente')
  const f2 = fakeFetch({ [`GET /patient/${NUOVO}/stats`]: [500, {}] })
  const r2 = await T.leggiStats(client(f2), fakeDb(), A, Q)
  assert.equal(r2.status, 500); assert.ok(!f2.calls.some(c => c.includes(`/patient/${UID}`)), 'nessun ripiego su 5xx')
  const f3 = fakeFetch({ [`GET /patient/${NUOVO}/stats`]: [403, {}] })
  const r3 = await T.leggiStats(client(f3), fakeDb({ uid: null }), A, Q)
  assert.equal(r3.status, 403); assert.match(T.erroreSidly(r3), /HTTP 403.*user_id SiDLY non noto/)
})

test('tutti i tentativi falliti: errore con stato di ogni chiamata, mai scritture', async () => {
  const f = fakeFetch({ [`GET /patient/${NUOVO}/stats`]: [403, {}], [`GET /patient/${UID}/stats`]: [403, {}], [`GET /patient/${UID}`]: [200, { data: { imei: NUOVO } }] })
  const r = await T.leggiStats(client(f), fakeDb(), A, Q)
  assert.equal(r.status, 403)
  assert.match(T.erroreSidly(r), /imei\} \/stats -> 403|\/stats -> 403; GET \/patient\/\{user_id\}\/stats -> 403/)
  assert.ok(f.calls.every(c => c.startsWith('GET ') || c === 'POST /user/login'), 'solo GET (e login) verso SiDLY')
})

test('registraSostituzioneImei: registra il vecchio IMEI e prepara lo stato del nuovo; idempotente e validato', async () => {
  const db = fakeDb()
  const daTs = Date.parse('2026-11-20T00:00:00Z') / 1000
  const r = await T.registraSostituzioneImei(db, { assistitoId: 7, vecchio: VECCHIO, nuovo: NUOVO, daTs })
  assert.equal(r.registrato, true); assert.equal(r.backfill_da_ts, daTs)
  const ultimo = db.log.batch.at(-1)
  assert.equal(ultimo.length, 2)
  assert.match(ultimo[0].sql, /INSERT OR IGNORE INTO sidly_imei/); assert.deepEqual(ultimo[0].b.slice(0, 2), [VECCHIO, 7])
  assert.match(ultimo[1].sql, /ON CONFLICT\(imei\) DO UPDATE/); assert.match(ultimo[1].sql, /COALESCE\(sidly_stato\.backfill_da_ts/); assert.deepEqual(ultimo[1].b.slice(0, 3), [NUOVO, 7, daTs])
  assert.equal((await T.registraSostituzioneImei(db, { assistitoId: 7, vecchio: NUOVO, nuovo: NUOVO })).registrato, false)
  assert.equal((await T.registraSostituzioneImei(db, { assistitoId: 7, vecchio: '', nuovo: NUOVO })).registrato, false)
  assert.equal((await T.registraSostituzioneImei(db, { assistitoId: 7, vecchio: 'abc', nuovo: NUOVO })).registrato, false)
})

test('diagnosiAssistito: stato e corpo delle risposte, conclusione sul ripiego; sola lettura', async () => {
  const f = fakeFetch({
    [`GET /patient/${NUOVO}/stats`]: [403, { message: 'IMEI non trovato o accesso negato' }], [`GET /patient/${UID}/stats`]: [200, stats],
    [`GET /patient/${NUOVO}`]: [403, { message: 'IMEI non trovato o accesso negato' }], [`GET /patient/${UID}`]: [200, { data: { imei: VECCHIO, user_id: UID } }],
    [`GET /patientIntegrate/${NUOVO}`]: [403, {}],
  })
  const db = fakeDb({ stato: { backfill_da_ts: 1760000000, backfill_fino_ts: null, ultimo_errore: 'x', completo_ts: null } })
  // assistitiAttivi legge da assistiti: il DB finto restituisce [] -> 404 atteso senza assistito
  const vuoto = await T.diagnosiAssistito({ db, env: ENV, assistitoId: 7, fetchImpl: f })
  assert.equal(vuoto.httpStatus, 404)
  const dbA = fakeDb({ stato: null }); const base = dbA.prepare
  dbA.prepare = (sql) => { const o = base(sql); if (/FROM assistiti/.test(sql)) o.bind = (...b) => ({ all: async () => ({ results: [{ id: 7, imei: NUOVO, nome: 'T', nome_assistito: 'Maria', cognome_assistito: 'Rossi' }] }), first: async () => null }); return o }
  const d = await T.diagnosiAssistito({ db: dbA, env: ENV, assistitoId: 7, da: '2026-10-09', fetchImpl: f })
  assert.equal(d.httpStatus, 200)
  const s = d.result.sonde
  assert.equal(s.find(x => x.chiamata === 'GET /patient/{imei_crm}/stats').status, 403)
  assert.match(s.find(x => x.chiamata === 'GET /patient/{imei_crm}/stats').corpo_errore, /accesso negato/)
  assert.equal(s.find(x => x.chiamata === 'GET /patient/{user_id}/stats').status, 200)
  assert.ok(d.result.conclusioni.some(c => /legata|lega il paziente all'IMEI 868298060000001/.test(c)))
  assert.ok(d.result.conclusioni.some(c => /risponde con il user_id/.test(c)))
  assert.ok(f.calls.every(c => c.startsWith('GET ') || c === 'POST /user/login'))
  assert.equal(dbA.log.batch.length + dbA.log.run.length, 0, 'nessuna scrittura nel DB')
})
