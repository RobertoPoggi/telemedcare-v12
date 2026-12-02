/**
 * Telemetria SiDLY: DB statistico delle misure degli assistiti eCura.
 *
 * PRINCIPI (decisi dal titolare, non negoziabili):
 *  - i dati passano SEMPRE da SiDLY: il CRM li LEGGE con le API di SiDLY (GET /patient/{imei}/stats e GET /patientIntegrateAlarm/{imei});
 *  - il CRM NON riceve frame dai braccialetti e NON scrive URL di consegna sui dispositivi (nessun set-url-for-band / delete-url-for-band);
 *  - uso esclusivamente statistico, non gestionale: assistiti e caregiver continuano a usare la piattaforma SiDLY.
 *
 *  - Storico (pull):  eseguiStorico()  <- GET /patient/{imei}/stats  (+ /patientIntegrateAlarm/{imei})
 *  - Report medie / dataset CSV: reportMedie(), datasetMisure(), statoTelemetria()
 *
 * Vincoli di D1 rispettati:
 *  - nessun ALTER sulla tabella leads (100 colonne): solo tabelle laterali (sidly_misure, sidly_eventi, sidly_stato);
 *  - UNA riga per (imei, istante) con tutte le metriche in colonne: meno scritture (limite giornaliero di operazioni D1);
 *  - scritture sempre a blocchi (db.batch) e storico a finestre di 7 giorni con tetto di righe per chiamata, ripartendo dal cursore;
 *  - le letture (GET stato/report) NON creano tabelle: le tabelle si creano alla prima scrittura confermata.
 *
 * HRV (SDNN/RMSSD), passi e le altre metriche arrivano da /stats, quindi servono aggiornamenti periodici dello storico (riletture degli ultimi giorni).
 * Tutti i timestamp di /stats e degli allarmi di SiDLY sono UTC.
 */
import { SidlyClient, sidlyConfigError, IMEI_PRECEDENTI_SQL, type SidlyEnv, type Fetch } from './sidly-sync'

export const MISURE_SQL = `CREATE TABLE IF NOT EXISTS sidly_misure (
  imei TEXT NOT NULL, ts INTEGER NOT NULL,
  hr REAL, hr_q INTEGER, spo2 REAL, spo2_q INTEGER, affid INTEGER, temp REAL, steps REAL, steps_tot REAL, pressure REAL,
  sdnn REAL, rmssd REAL, resp REAL, hr_rest REAL, wear REAL, fonte TEXT,
  PRIMARY KEY (imei, ts)) WITHOUT ROWID`
export const EVENTI_SQL = `CREATE TABLE IF NOT EXISTS sidly_eventi (
  imei TEXT NOT NULL, ts INTEGER NOT NULL, tipo TEXT NOT NULL, origine TEXT, alarm_id INTEGER,
  batt INTEGER, pulse REAL, spo2 REAL, temp REAL, lat REAL, lon REAL, dettaglio TEXT, gestito_da TEXT,
  PRIMARY KEY (imei, ts, tipo)) WITHOUT ROWID`
export const STATO_SQL = `CREATE TABLE IF NOT EXISTS sidly_stato (
  imei TEXT PRIMARY KEY, assistito_id INTEGER,
  backfill_da_ts INTEGER, backfill_fino_ts INTEGER, backfill_righe INTEGER DEFAULT 0,
  ultimo_errore TEXT, registrato_ts INTEGER, completo_ts INTEGER, updated_at TEXT)`

let tabelleOk: any = null
/** Crea le tabelle (una volta per istanza). Chiamata SOLO da percorsi di scrittura. */
export async function assicuraTabelle(db: any): Promise<void> {
  if (tabelleOk === db) return
  await db.batch([db.prepare(MISURE_SQL), db.prepare(EVENTI_SQL), db.prepare(STATO_SQL), db.prepare(IMEI_PRECEDENTI_SQL)])
  // Tabella creata da una versione precedente: aggiunge le due colonne nuove (solo sidly_stato, piccola).
  try {
    const c = await db.prepare(`SELECT COUNT(*) AS n FROM pragma_table_info('sidly_stato') WHERE name IN ('registrato_ts','completo_ts')`).first()
    if (Number(c?.n) < 2) for (const col of ['registrato_ts', 'completo_ts']) { try { await db.prepare(`ALTER TABLE sidly_stato ADD COLUMN ${col} INTEGER`).run() } catch { /* gia' presente */ } }
  } catch { /* solo migrazione */ }
  // Tabella misure creata prima dell'indice di affidabilita': aggiunge la colonna (nessun dato perso).
  try {
    const c = await db.prepare(`SELECT COUNT(*) AS n FROM pragma_table_info('sidly_misure') WHERE name = 'affid'`).first()
    if (Number(c?.n) < 1) { try { await db.prepare(`ALTER TABLE sidly_misure ADD COLUMN affid INTEGER`).run() } catch { /* gia' presente */ } }
  } catch { /* solo migrazione */ }
  tabelleOk = db
}
/** Solo per i test: dimentica che le tabelle sono state create. */
export function dimenticaTabelle(): void { tabelleOk = null }

// ─────────────────────────────────────────────────────────────────────────────
// Utilità
// ─────────────────────────────────────────────────────────────────────────────
const digits = (v: unknown) => String(v ?? '').replace(/\D/g, '')
const IMEI_RE = /^\d{14,17}$/
/** Misure ravvicinate si fondono in un solo punto per queste finestre di secondi nei report. */
export const BUCKET_S = 120

function num(v: unknown): number | null {
  if (v === null || v === undefined || v === '') return null
  const x = typeof v === 'number' ? v : Number(String(v).replace(',', '.'))
  return Number.isFinite(x) ? x : null
}
function inRange(v: number | null, lo: number, hi: number): number | null { return v !== null && v >= lo && v <= hi ? v : null }
const sqlNum = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? String(v) : 'NULL')

// ─────────────────────────────────────────────────────────────────────────────
// Modello dati
// ─────────────────────────────────────────────────────────────────────────────
export type Fonte = 'stats'
export interface Misura {
  imei: string; ts: number; fonte: Fonte
  hr?: number | null; hr_q?: number | null; spo2?: number | null; spo2_q?: number | null; temp?: number | null
  steps?: number | null; steps_tot?: number | null; pressure?: number | null; sdnn?: number | null; rmssd?: number | null
  resp?: number | null; hr_rest?: number | null; wear?: number | null
  /** Indice di affidabilita' della rilevazione (0-3: 0 inaffidabile ... 3 ottima) = il livello piu' basso tra quelli dichiarati da SiDLY per quell'istante. */
  affid?: number | null
}
/**
 * Una riga di sidly_misure e' una «misurazione» della persona solo se porta almeno un valore fisiologico (battito, SpO2, temperatura,
 * respiro, FC a riposo, HRV). Le righe con la sola pressione atmosferica (sensore barometrico del braccialetto) o i soli passi arrivano
 * anche a braccialetto non indossato: si salvano (i passi servono) ma NON contano come misurazioni.
 */
export const VITALE_SQL = '(hr IS NOT NULL OR spo2 IS NOT NULL OR temp IS NOT NULL OR resp IS NOT NULL OR hr_rest IS NOT NULL OR sdnn IS NOT NULL OR rmssd IS NOT NULL)'
export const eVitale = (m: { hr?: number | null; spo2?: number | null; temp?: number | null; resp?: number | null; hr_rest?: number | null; sdnn?: number | null; rmssd?: number | null }) =>
  [m.hr, m.spo2, m.temp, m.resp, m.hr_rest, m.sdnn, m.rmssd].some(v => typeof v === 'number' && Number.isFinite(v))
const COLS = ['hr', 'hr_q', 'spo2', 'spo2_q', 'affid', 'temp', 'steps', 'steps_tot', 'pressure', 'sdnn', 'rmssd', 'resp', 'hr_rest', 'wear'] as const
export interface Evento {
  imei: string; ts: number; tipo: string; origine: 'api'; alarm_id?: number | null; batt?: number | null
  pulse?: number | null; spo2?: number | null; temp?: number | null; lat?: number | null; lon?: number | null; dettaglio?: string; gestito_da?: string
}

/** Fonde righe con la stessa chiave (imei, ts): i valori presenti vincono su quelli assenti. */
export function fondiMisure(righe: Misura[]): Misura[] {
  const m = new Map<string, Misura>()
  for (const r of righe) {
    if (!IMEI_RE.test(r.imei) || !Number.isInteger(r.ts) || r.ts <= 0) continue
    const k = r.imei + ':' + r.ts
    const o = m.get(k)
    if (!o) { m.set(k, { ...r }); continue }
    for (const c of COLS) if (r[c] !== null && r[c] !== undefined) (o as any)[c] = (c === 'affid' && typeof o.affid === 'number') ? Math.min(o.affid, r[c] as number) : r[c]
    o.fonte = r.fonte
  }
  return [...m.values()]
}

/** INSERT multi-riga con upsert: solo numeri sanificati e IMEI di sole cifre (nessun testo libero). I NULL non cancellano valori esistenti. */
export function istruzioniMisure(db: any, righe: Misura[], dimBlocco = 40): any[] {
  const rr = fondiMisure(righe)
  const out: any[] = []
  const set = COLS.map(c => `${c}=COALESCE(excluded.${c},${c})`).join(',') + ',fonte=excluded.fonte'
  for (let i = 0; i < rr.length; i += dimBlocco) {
    const vals = rr.slice(i, i + dimBlocco).map(r => `('${r.imei}',${r.ts},${COLS.map(c => sqlNum((r as any)[c])).join(',')},'stats')`).join(',')
    out.push(db.prepare(`INSERT INTO sidly_misure (imei,ts,${COLS.join(',')},fonte) VALUES ${vals} ON CONFLICT(imei,ts) DO UPDATE SET ${set}`))
  }
  return out
}

function istruzioneEvento(db: any, e: Evento, aggiorna: boolean): any {
  const base = `INSERT INTO sidly_eventi (imei,ts,tipo,origine,alarm_id,batt,pulse,spo2,temp,lat,lon,dettaglio,gestito_da) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`
  const sql = aggiorna
    ? base + ` ON CONFLICT(imei,ts,tipo) DO UPDATE SET alarm_id=COALESCE(excluded.alarm_id,alarm_id), dettaglio=COALESCE(excluded.dettaglio,dettaglio), gestito_da=COALESCE(excluded.gestito_da,gestito_da)`
    : base + ` ON CONFLICT(imei,ts,tipo) DO NOTHING`
  const n = (v: any) => (typeof v === 'number' && Number.isFinite(v) ? v : null)
  return db.prepare(sql).bind(e.imei, e.ts, e.tipo, e.origine, n(e.alarm_id), n(e.batt), n(e.pulse), n(e.spo2), n(e.temp), n(e.lat), n(e.lon),
    e.dettaglio ? String(e.dettaglio).replace(/[\u0000-\u001f]+/g, ' ').slice(0, 300) : null, e.gestito_da ? String(e.gestito_da).slice(0, 80) : null)
}

// ─────────────────────────────────────────────────────────────────────────────
// Storico (pull) da /patient/{imei}/stats
// ─────────────────────────────────────────────────────────────────────────────
type Colonna = typeof COLS[number]
const STATS_MAP: Array<{ k: string; col: Colonna; lo: number; hi: number }> = [
  { k: 'pulse', col: 'hr', lo: 25, hi: 250 }, { k: 'sat', col: 'spo2', lo: 50, hi: 100 }, { k: 'temperature', col: 'temp', lo: 20, hi: 45 },
  { k: 'pressure', col: 'pressure', lo: 0.0001, hi: 1e6 }, { k: 'sdnn', col: 'sdnn', lo: 0.0001, hi: 1000 }, { k: 'rmssd', col: 'rmssd', lo: 0.0001, hi: 1000 },
  { k: 'respiration', col: 'resp', lo: 3, hi: 60 }, { k: 'restingPulse', col: 'hr_rest', lo: 25, hi: 200 }, { k: 'steps', col: 'steps', lo: 0, hi: 1e6 },
]

/** Etichette leggibili delle metriche di /stats (per l'anteprima a video). */
export const ETICHETTE_STATS: Record<string, { nome: string; unita: string }> = {
  pulse: { nome: 'Frequenza cardiaca', unita: 'bpm' }, sat: { nome: 'SpO2', unita: '%' }, temperature: { nome: 'Temperatura cutanea', unita: '°C' },
  pressure: { nome: 'Pressione atmosferica (probabile sensore barometrico, NON la pressione arteriosa)', unita: 'hPa' }, sdnn: { nome: 'HRV SDNN', unita: 'ms' }, rmssd: { nome: 'HRV RMSSD', unita: 'ms' },
  respiration: { nome: 'Respiro', unita: 'atti/min' }, restingPulse: { nome: 'FC a riposo', unita: 'bpm' },
}
export interface RiepilogoMetrica { chiave: string; nome: string; unita: string; n: number; min: number; max: number; media: number; ultimo: number; ts_ultimo: string }
export interface RiepilogoQualita { n: number; media: number | null; buone_pct: number | null; livelli: Record<string, number> }
export interface AffidabilitaStats { fc: RiepilogoQualita; spo2: RiepilogoQualita; complessiva: RiepilogoQualita; /** Testi trust_lvl cosi' come arrivano da SiDLY (i piu' frequenti), per verificare la scala. */ valori_grezzi: Array<{ testo: string; n: number }> }

/** Livelli di affidabilita' 0-3 contenuti nel testo trust_lvl di SiDLY (es. "HR=3,SpO2=2"); un numero solo vale come livello complessivo. */
export function livelliTrust(testo: string): { hr?: number; spo2?: number; min?: number } {
  const out: { hr?: number; spo2?: number; min?: number } = {}
  const liv: number[] = []
  const t = String(testo ?? '').trim()
  if (/^\d$/.test(t) && Number(t) <= 3) liv.push(Number(t))
  const re = /([A-Za-z][A-Za-z0-9_]*)\s*[=:]\s*(\d+)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(t))) {
    const v = Number(m[2]); if (!(v >= 0 && v <= 3)) continue
    liv.push(v)
    const k = m[1].toLowerCase().replace(/[^a-z0-9]/g, '')
    if (k === 'hr' || k === 'pulse') out.hr = v
    if (k === 'spo2' || k === 'sat') out.spo2 = v
  }
  if (liv.length) out.min = Math.min(...liv)
  return out
}
function riepQualita(vals: Array<number | null | undefined>): RiepilogoQualita {
  const v = vals.filter((x): x is number => typeof x === 'number' && Number.isFinite(x))
  const livelli: Record<string, number> = { '0': 0, '1': 0, '2': 0, '3': 0 }
  for (const x of v) livelli[String(Math.max(0, Math.min(3, Math.round(x))))]++
  return { n: v.length, media: v.length ? v.reduce((t, x) => t + x, 0) / v.length : null, buone_pct: v.length ? Math.round(v.filter(x => x >= 2).length / v.length * 100) : null, livelli }
}

export interface StatsParsed {
  /** Valori veri letti (min/media/max/ultimo per metrica) e affidabilita': servono solo all'anteprima. */
  riepilogo: RiepilogoMetrica[]
  affidabilita: AffidabilitaStats
  righe: Misura[]
  punti: Record<string, number>
  da: number | null; a: number | null
  /** Misurazioni vere (con almeno un valore fisiologico) e istante dell'ultima: le righe di sola pressione atmosferica o soli passi non contano. */
  vitali: number; a_vitale: number | null
  /** Controllo sul significato dei passi: totale dichiarato da SiDLY vs somma dei punti del grafico. */
  passi: { dichiarato: number | null; somma_punti: number; dailyTarget: number | null }
}

export function parseStats(json: any, imei: string): StatsParsed {
  const righe: Misura[] = []
  const punti: Record<string, number> = {}
  let da: number | null = null, a: number | null = null
  let somma = 0
  const acc: Record<string, { n: number; min: number; max: number; somma: number; ultimo: number; ts: number }> = {}
  const grezzi = new Map<string, number>()
  const root = json && typeof json === 'object' ? (json.data && typeof json.data === 'object' && !Array.isArray(json.data) && !json.pulse ? json.data : json) : {}
  for (const mp of STATS_MAP) {
    const blocco = root[mp.k]
    const chart = blocco && Array.isArray(blocco.chart) ? blocco.chart : []
    let n = 0
    for (const pt of chart) {
      let x = num(pt?.x)
      const y = inRange(num(pt?.y), mp.lo, mp.hi)
      if (x === null || y === null) continue
      if (x > 1e12) x = Math.round(x / 1000) // millisecondi
      x = Math.round(x)
      if (x <= 0) continue
      const m: Misura = { imei, ts: x, fonte: 'stats' }
      ;(m as any)[mp.col] = y
      const tr = String(pt?.trust_lvl ?? '').trim().slice(0, 120)
      if (tr) {
        if (grezzi.has(tr) || grezzi.size < 40) grezzi.set(tr, (grezzi.get(tr) || 0) + 1)
        const lv = livelliTrust(tr)
        if (mp.col === 'hr' && lv.hr !== undefined) m.hr_q = lv.hr
        if (mp.col === 'spo2' && lv.spo2 !== undefined) m.spo2_q = lv.spo2
        if (lv.min !== undefined) m.affid = lv.min
      }
      if (mp.col !== 'steps') {
        const o = acc[mp.k] || (acc[mp.k] = { n: 0, min: y, max: y, somma: 0, ultimo: y, ts: 0 })
        o.n++; o.somma += y; o.min = Math.min(o.min, y); o.max = Math.max(o.max, y)
        if (x >= o.ts) { o.ts = x; o.ultimo = y }
      }
      if (mp.col === 'steps') { m.steps_tot = inRange(num(pt?.total), 0, 1e7); somma += y }
      righe.push(m)
      n++
      da = da === null ? x : Math.min(da, x); a = a === null ? x : Math.max(a, x)
    }
    if (n) punti[mp.k] = n
  }
  const st = root.steps
  // Si tengono le righe con un valore fisiologico o con i passi; la sola pressione atmosferica (sensore del braccialetto) non e' una misura della persona e non si salva.
  const fuse = fondiMisure(righe).filter(r => eVitale(r) || (typeof r.steps === 'number' && Number.isFinite(r.steps)))
  const vit = fuse.filter(eVitale)
  const r1 = (x: number) => Math.round(x * 10) / 10
  const riepilogo: RiepilogoMetrica[] = STATS_MAP.filter(mp => acc[mp.k]).map(mp => {
    const o = acc[mp.k], e = ETICHETTE_STATS[mp.k] || { nome: mp.k, unita: '' }
    return { chiave: mp.k, nome: e.nome, unita: e.unita, n: o.n, min: r1(o.min), max: r1(o.max), media: r1(o.somma / o.n), ultimo: r1(o.ultimo), ts_ultimo: fmtSidlyData(o.ts) + ' UTC' }
  })
  const affidabilita: AffidabilitaStats = {
    fc: riepQualita(fuse.filter(r => r.hr !== null && r.hr !== undefined).map(r => r.hr_q)),
    spo2: riepQualita(fuse.filter(r => r.spo2 !== null && r.spo2 !== undefined).map(r => r.spo2_q)),
    complessiva: riepQualita(fuse.map(r => r.affid)),
    valori_grezzi: [...grezzi.entries()].sort((x, y) => y[1] - x[1]).slice(0, 6).map(([testo, n]) => ({ testo, n })),
  }
  return { riepilogo, affidabilita, righe: fuse, punti, da, a, vitali: vit.length, a_vitale: vit.length ? Math.max(...vit.map(r => r.ts)) : null, passi: { dichiarato: st ? num(st.total) : null, somma_punti: somma, dailyTarget: st ? num(st.dailyTarget) : null } }
}

const MAPPA_ALLARMI: Record<string, string> = { sos: 'sos', fall: 'fall', leavezone: 'zone', zone: 'zone', immo: 'immo', ocall: 'call', call: 'call' }

/** Cronologia allarmi di /patientIntegrateAlarm/{imei}: array (o oggetto con array) dal piu' recente. */
export function parseAllarmi(json: any, imei: string): Evento[] {
  const arr: any[] = Array.isArray(json) ? json : Array.isArray(json?.data) ? json.data : Array.isArray(json?.items) ? json.items : Array.isArray(json?.alarms) ? json.alarms : []
  const out: Evento[] = []
  for (const x of arr) {
    const tipo = MAPPA_ALLARMI[String(x?.type || '').toLowerCase()]
    const t = Date.parse(String(x?.receivedDate || ''))
    if (!tipo || !Number.isFinite(t)) continue
    const lat = inRange(num(x.latitude), -90, 90), lon = inRange(num(x.longitude), -180, 180)
    const nz = (v: number | null) => (v !== null && v !== 0 ? v : null)
    const noLoc = lat === null || lon === null || (lat === 0 && lon === 0)
    out.push({ imei, ts: Math.round(t / 1000), tipo, origine: 'api', alarm_id: num(x.id), batt: inRange(num(x.batteryLevel), 1, 100),
      pulse: nz(num(x.pulse)), spo2: nz(num(x.sat)), temp: inRange(num(x.temperature), 20, 45), lat: noLoc ? null : lat, lon: noLoc ? null : lon,
      dettaglio: typeof x?.description?.caseDescription === 'string' ? x.description.caseDescription : undefined, gestito_da: typeof x?.handledBy === 'string' ? x.handledBy : undefined })
  }
  return out
}

export const FINESTRA_S = 7 * 86400
/** Giorni riletti a ogni aggiornamento incrementale. */
export const RILETTURA_S = 2 * 86400
/** Se l'ultimo completamento e' piu' recente di cosi', l'assistito e' considerato aggiornato: nessuna chiamata (evita di rileggere gli stessi giorni a ogni passaggio). */
export const AGGIORNATO_S = 6 * 3600
/** Tetto del periodo richiesto (10 anni). */
export const MAX_STORICO_S = 3650 * 86400
const MIN_FINESTRA_S = 3600
export const fmtSidlyData = (s: number) => new Date(s * 1000).toISOString().slice(0, 19).replace('T', ' ')
/** 'YYYY-MM-DD' -> secondi UTC a mezzanotte; null se non valida. */
export function dataToSec(d: unknown): number | null {
  if (typeof d !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return null
  const t = Date.parse(d + 'T00:00:00Z')
  return Number.isFinite(t) ? Math.floor(t / 1000) : null
}

export interface AssistitoTel { assistito_id: number; imei: string; nome: string; /** true = braccialetto PRECEDENTE dello stesso assistito (cambio di IMEI) */ precedente?: boolean }

async function safeAll(db: any, sql: string, ...b: any[]): Promise<any[]> { try { const r = await db.prepare(sql).bind(...b).all(); return r?.results || [] } catch { return [] } }
async function safeFirst(db: any, sql: string, ...b: any[]): Promise<any | null> { try { return (await db.prepare(sql).bind(...b).first()) || null } catch { return null } }

/** Assistiti ATTIVI con IMEI. Il nome serve solo alla Dashboard. */
export async function assistitiAttivi(db: any, assistitoId?: number): Promise<AssistitoTel[]> {
  const rows = await safeAll(db, `SELECT id, imei, nome, nome_assistito, cognome_assistito FROM assistiti WHERE UPPER(COALESCE(status,'')) = 'ATTIVO' AND imei IS NOT NULL AND imei != '' ${assistitoId ? 'AND id = ?' : ''} ORDER BY id`, ...(assistitoId ? [assistitoId] : []))
  const out: AssistitoTel[] = []
  const visti = new Set<string>()
  for (const r of rows) {
    const imei = digits(r.imei)
    if (!IMEI_RE.test(imei) || visti.has(imei)) continue
    visti.add(imei)
    const nome = [r.nome_assistito, r.cognome_assistito].filter(Boolean).join(' ').trim() || String(r.nome || '')
    out.push({ assistito_id: Number(r.id), imei, nome })
  }
  return out
}

// ─────────────────────────────────────────────────────────────────────────────
// Braccialetti PRECEDENTI (cambio di IMEI): le misure restano dell'assistito
// ─────────────────────────────────────────────────────────────────────────────
/** IMEI precedenti per assistito. Un IMEI che oggi e' l'IMEI attuale di UN ALTRO assistito non conta come precedente (vince il proprietario attuale). */
export async function imeiPrecedenti(db: any, assistitoId?: number): Promise<Map<number, string[]>> {
  const rows = await safeAll(db, `SELECT p.imei, p.assistito_id FROM sidly_imei p WHERE ${assistitoId ? 'p.assistito_id = ? AND ' : ''}NOT EXISTS (SELECT 1 FROM assistiti a WHERE a.imei = p.imei AND a.id != p.assistito_id) ORDER BY p.creato_il, p.imei`, ...(assistitoId ? [assistitoId] : []))
  const m = new Map<number, string[]>()
  for (const r of rows) {
    const imei = digits(r.imei)
    if (!IMEI_RE.test(imei)) continue
    const id = Number(r.assistito_id)
    const l = m.get(id) || []
    if (!l.includes(imei)) l.push(imei)
    m.set(id, l)
  }
  return m
}
/** Tutti gli IMEI di un assistito: l'attuale per primo, poi i precedenti. */
export const tuttiImei = (attuale: string, prec: Map<number, string[]>, id: number) => [attuale, ...(prec.get(id) || []).filter(x => x !== attuale)]

/** Assistiti ATTIVI con il loro IMEI attuale e, dopo tutti gli attuali, i braccialetti precedenti (le misure vanno comunque all'assistito). */
export async function assistitiConPrecedenti(db: any): Promise<AssistitoTel[]> {
  const lista = await assistitiAttivi(db)
  const prec = await imeiPrecedenti(db)
  const visti = new Set(lista.map(x => x.imei))
  const out = [...lista]
  for (const a of lista) for (const im of (prec.get(a.assistito_id) || [])) {
    if (visti.has(im)) continue
    visti.add(im)
    out.push({ assistito_id: a.assistito_id, imei: im, nome: `${a.nome} (braccialetto precedente ...${im.slice(-4)})`, precedente: true })
  }
  return out
}

/** Un assistito ATTIVO, con il suo IMEI attuale oppure (se richiesto) uno dei suoi IMEI precedenti registrati. Vuoto se non esiste o l'IMEI non e' suo. */
export async function assistitoTarget(db: any, assistitoId: number, imeiScelto?: string): Promise<AssistitoTel[]> {
  const lista = await assistitiAttivi(db, assistitoId)
  if (!imeiScelto) return lista
  const a = lista[0]
  if (!a) return []
  const im = digits(imeiScelto)
  if (im === a.imei) return lista
  const prec = (await imeiPrecedenti(db, assistitoId)).get(assistitoId) || []
  if (!prec.includes(im)) return []
  return [{ assistito_id: a.assistito_id, imei: im, nome: `${a.nome} (braccialetto precedente ...${im.slice(-4)})`, precedente: true }]
}

/** Registra (o toglie) un braccialetto PRECEDENTE di un assistito. Non tocca le misure: serve solo ad attribuirle all'assistito e a leggerle da SiDLY. */
export async function gestisciImeiPrecedente(db: any, o: { assistitoId: number; imei: unknown; rimuovi?: boolean; origine?: string }): Promise<{ httpStatus: number; result: { esito: 'ok' | 'errore'; errore?: string; imei_precedenti?: string[] } }> {
  const err = (httpStatus: number, errore: string) => ({ httpStatus, result: { esito: 'errore' as const, errore } })
  const imei = digits(o.imei)
  if (!IMEI_RE.test(imei)) return err(400, 'IMEI non valido (servono da 14 a 17 cifre)')
  const a = await safeFirst(db, 'SELECT id, imei FROM assistiti WHERE id = ?', o.assistitoId)
  if (!a) return err(404, 'Assistito non trovato')
  try {
    if (o.rimuovi) {
      await db.prepare('DELETE FROM sidly_imei WHERE imei = ? AND assistito_id = ?').bind(imei, o.assistitoId).run().catch(() => {})
    } else {
      if (digits(a.imei) === imei) return err(400, 'Questo e\' gia\' l\'IMEI attuale dell\'assistito')
      const altro = await safeFirst(db, 'SELECT id FROM assistiti WHERE imei = ? AND id != ?', imei, o.assistitoId)
      if (altro) return err(409, 'Questo IMEI e\' l\'IMEI attuale di un altro assistito')
      const altroPrec = await safeFirst(db, 'SELECT assistito_id FROM sidly_imei WHERE imei = ?', imei)
      if (altroPrec && Number(altroPrec.assistito_id) !== o.assistitoId) return err(409, 'Questo IMEI e\' gia\' registrato come precedente di un altro assistito')
      await db.batch([db.prepare(IMEI_PRECEDENTI_SQL), db.prepare('INSERT OR IGNORE INTO sidly_imei (imei, assistito_id, origine, creato_il) VALUES (?,?,?,?)').bind(imei, o.assistitoId, o.origine || 'inserito dall\'operatore', new Date().toISOString())])
    }
  } catch { return err(500, 'Scrittura non riuscita') }
  return { httpStatus: 200, result: { esito: 'ok', imei_precedenti: (await imeiPrecedenti(db, o.assistitoId)).get(o.assistitoId) || [] } }
}

export interface StoricoOpzioni {
  db: any; env: SidlyEnv; da: string; dryRun: boolean; assistitoId?: number
  /** Con assistitoId: legge questo braccialetto PRECEDENTE dell'assistito invece dell'attuale. */
  imei?: string
  nowSec?: number; fetchImpl?: Fetch; maxFinestre?: number; maxRighe?: number
}
export interface StoricoAssistito {
  assistito_id: number; imei: string; nome: string; finestre: number; righe: number; fino_a: string | null; completato: boolean
  /** true = braccialetto PRECEDENTE dell'assistito (cambio di IMEI) */
  precedente?: boolean
  eventi?: number; errore?: string
  inizio_da?: string; aggiornato?: boolean
  /** Modalita' «ultime N»: dove riprendere se non e' finito, righe raccolte in tutto, periodo delle righe di questa richiesta. */
  continua?: { prima_di: number; raccolte: number }
  raccolte_totali?: number; dal?: string; al?: string
  /** Misurazioni vere (con valore fisiologico) aggiunte da questa richiesta, e perche' la ricerca si e' fermata: 'richieste' (raggiunte N), 'inizio' (arrivata all'attivazione: non c'e' altro da caricare), 'gia_caricate' (modalita' aggiorna: trovate misure gia' nel DB), 'limite' (da riprendere). */
  misurazioni?: number; motivo_fine?: 'richieste' | 'inizio' | 'gia_caricate' | 'limite'
  anteprima?: { finestra: string; ultime_stima?: number; gia_nel_db?: number; punti: Record<string, number>; righe: number; da?: string; a?: string; passi: StatsParsed['passi']; eventi_trovati?: number; stima_righe_totali?: number; inizio_da?: string; finestre_totali?: number; esempio?: any[]; /** Valori veri letti nella settimana (min/media/max/ultimo) e affidabilita' (0-3). */ riepilogo?: RiepilogoMetrica[]; affidabilita?: AffidabilitaStats; /** Ultima misura trovata su SiDLY (anche se vecchia) e giorni di silenzio. */ ultima_misura?: string; silenzio_giorni?: number; /** Solo modalita' «aggiorna affidabilita'»: stato del DB e quanto SiDLY puo' completare. */ affid_db?: { righe: number; senza_affidabilita: number; dal?: string; al?: string; finestre_totali: number; colonna_presente: boolean }; affid_finestra?: { righe_db: number; da_sidly: number; da_aggiornare: number }; /** Misurazioni vere gia' nel DB per questo IMEI e periodo coperto. */ db_dal?: string; db_al?: string; /** Della settimana letta: misurazioni gia' nel DB e nuove. */ gia_settimana?: number; nuove_settimana?: number; /** Modalita' aggiorna: ultima misurazione gia' nel DB, giorni da coprire, finestre da leggere. */ ultima_nel_db?: string; giorni_scoperti?: number }
}
export interface StoricoRisultato { httpStatus: number; result: { esito: 'anteprima' | 'eseguito' | 'errore'; completato?: boolean; errore?: string; assistiti?: StoricoAssistito[]; righe_scritte?: number; finestre_eseguite?: number; avvisi?: string[]; limiti?: { max_finestre: number; max_righe: number } } }

// ─────────────────────────────────────────────────────────────────────────────
// Lettura di /stats con ripiego sull'identita' SiDLY del paziente (sostituzione del braccialetto)
// ─────────────────────────────────────────────────────────────────────────────
/** Stati con cui SiDLY dice «questo IMEI non e' (piu') accessibile»: solo in questi casi si ripiega sul user_id. */
const STATI_IMEI_NON_ACCESSIBILE = [403, 404]

export interface RispostaStats { status: number; json: any; motivo?: string; testo?: string; via: 'imei' | 'user_id' | 'imei_sidly'; tentativi: string[] }

/** user_id SiDLY del paziente, salvato dal sync anagrafico (sidly_sync). Solo lettura. */
export async function userIdSidly(db: any, assistitoId: number): Promise<string | null> {
  const r = await safeFirst(db, 'SELECT sidly_user_id FROM sidly_sync WHERE assistito_id = ?', assistitoId)
  const u = digits(r?.sidly_user_id)
  return u || null
}

/**
 * GET /patient/{imei}/stats. Se SiDLY risponde 403/404 per l'IMEI del CRM (braccialetto sostituito: il portale lega il paziente
 * al dispositivo attuale e riporta lo storico del vecchio), si riprova con l'identita' del paziente: GET /patient/{user_id}/stats.
 * Le misure restano attribuite all'IMEI del CRM (a.imei). Mai per un braccialetto PRECEDENTE: ritornerebbe lo storico dell'assistito
 * una seconda volta sotto un altro IMEI. Solo GET: nessuna scrittura su SiDLY.
 */
export async function leggiStats(client: SidlyClient, db: any, a: AssistitoTel, query: string): Promise<RispostaStats> {
  const g = await client.request('GET', `/patient/${a.imei}/stats?${query}`)
  const tentativi = [`GET /patient/{imei}/stats -> ${g.status}`]
  if ((g.status >= 200 && g.status < 300) || a.precedente || !STATI_IMEI_NON_ACCESSIBILE.includes(g.status)) return { ...g, via: 'imei', tentativi }
  const uid = await userIdSidly(db, a.assistito_id)
  if (!uid) { tentativi.push('user_id SiDLY non noto (sidly_sync): nessun ripiego'); return { ...g, via: 'imei', tentativi } }
  // 1) identita' del paziente
  const g2 = await client.request('GET', `/patient/${uid}/stats?${query}`)
  tentativi.push(`GET /patient/{user_id}/stats -> ${g2.status}`)
  if (g2.status >= 200 && g2.status < 300) return { ...g2, via: 'user_id', tentativi }
  // 2) IMEI che SiDLY stessa associa oggi al paziente (se diverso da quello del CRM)
  const sc = await client.request('GET', `/patient/${uid}`)
  tentativi.push(`GET /patient/{user_id} -> ${sc.status}`)
  if (sc.status >= 200 && sc.status < 300) {
    const r = sc.json && typeof sc.json === 'object' && sc.json.data && typeof sc.json.data === 'object' && !Array.isArray(sc.json.data) ? sc.json.data : (sc.json || {})
    const imeiSidly = digits(r.imei ?? r.band?.imei)
    if (IMEI_RE.test(imeiSidly) && imeiSidly !== a.imei) {
      const g3 = await client.request('GET', `/patient/${imeiSidly}/stats?${query}`)
      tentativi.push(`GET /patient/{imei_sidly}/stats -> ${g3.status}`)
      if (g3.status >= 200 && g3.status < 300) return { ...g3, via: 'imei_sidly', tentativi }
    } else tentativi.push('SiDLY non indica un IMEI diverso da quello del CRM')
  }
  return { ...g, via: 'imei', tentativi }
}

/** Messaggio d'errore con lo stato di SiDLY e, se c'e' stato un ripiego, l'esito di ogni tentativo (finisce in sidly_stato.ultimo_errore). */
export function erroreSidly(g: { status: number; motivo?: string; tentativi?: string[] }): string {
  return `SiDLY ha risposto HTTP ${g.status}${g.motivo ? ': ' + g.motivo : ''}` + (g.tentativi && g.tentativi.length > 1 ? ` [${g.tentativi.join('; ')}]` : '')
}

/** Il braccialetto e' stato sostituito nel CRM: registra il vecchio IMEI come precedente e prepara lo stato del nuovo (idempotente, non tocca misure ne' SiDLY). */
export async function registraSostituzioneImei(db: any, o: { assistitoId: number; vecchio: unknown; nuovo: unknown; daTs?: number; origine?: string; nowSec?: number }): Promise<{ registrato: boolean; motivo?: string; backfill_da_ts?: number }> {
  const vecchio = digits(o.vecchio), nuovo = digits(o.nuovo)
  if (!IMEI_RE.test(vecchio) || !IMEI_RE.test(nuovo)) return { registrato: false, motivo: 'IMEI non valido o assente' }
  if (vecchio === nuovo) return { registrato: false, motivo: 'IMEI invariato' }
  const nowSec = o.nowSec ?? Math.floor(Date.now() / 1000)
  const daTs = o.daTs ?? Math.floor(nowSec / 86400) * 86400
  await assicuraTabelle(db)
  const adesso = new Date(nowSec * 1000).toISOString()
  await db.batch([
    db.prepare('INSERT OR IGNORE INTO sidly_imei (imei, assistito_id, origine, creato_il) VALUES (?,?,?,?)').bind(vecchio, o.assistitoId, o.origine || 'sostituzione dispositivo (DDT)', adesso),
    db.prepare(`INSERT INTO sidly_stato (imei, assistito_id, backfill_da_ts, updated_at) VALUES (?,?,?,?)
      ON CONFLICT(imei) DO UPDATE SET assistito_id = excluded.assistito_id, backfill_da_ts = COALESCE(sidly_stato.backfill_da_ts, excluded.backfill_da_ts), updated_at = excluded.updated_at`).bind(nuovo, o.assistitoId, daTs, adesso),
  ])
  return { registrato: true, backfill_da_ts: daTs }
}

export interface SondaSidly { chiamata: string; path: string; status: number | null; esito: string; corpo_errore?: string; dettaglio?: any }

/**
 * Diagnosi in SOLA LETTURA di un assistito: stato, URL esatto e corpo delle risposte di SiDLY per l'IMEI del CRM e per il user_id.
 * Dice se il portale lega il paziente a un IMEI diverso da quello del CRM e se /stats risponde con l'IMEI e/o con il user_id.
 * Dei 2xx si riportano solo conteggi e campi di identita' (mai l'intero corpo); dei 4xx/5xx il corpo (max 600 caratteri).
 */
export async function diagnosiAssistito(o: { db: any; env: any; assistitoId: number; da?: string; fetchImpl?: Fetch; nowSec?: number }): Promise<{ httpStatus: number; result: any }> {
  const cfg = sidlyConfigError(o.env)
  if (cfg) return { httpStatus: 503, result: { esito: 'errore', errore: cfg } }
  const nowSec = o.nowSec ?? Math.floor(Date.now() / 1000)
  const lista = await assistitiAttivi(o.db, o.assistitoId)
  const a = lista[0]
  if (!a) return { httpStatus: 404, result: { esito: 'errore', errore: 'Assistito non trovato, non ATTIVO o senza IMEI' } }
  const uid = await userIdSidly(o.db, a.assistito_id)
  const st = await safeFirst(o.db, 'SELECT backfill_da_ts, backfill_fino_ts, ultimo_errore, completo_ts FROM sidly_stato WHERE imei = ?', a.imei)
  const dalla = o.da ? dataToSec(o.da) : null
  if (o.da && dalla === null) return { httpStatus: 400, result: { esito: 'errore', errore: 'Parametro da non valido (AAAA-MM-GG)' } }
  const da = dalla ?? Math.max(nowSec - FINESTRA_S, st?.backfill_da_ts != null ? Number(st.backfill_da_ts) : 0)
  const a2 = Math.min(da + FINESTRA_S, nowSec) - 1
  const q = `fromDate=${encodeURIComponent(fmtSidlyData(da))}&toDate=${encodeURIComponent(fmtSidlyData(a2))}`
  const client = new SidlyClient(o.env, o.fetchImpl)
  const sonde: SondaSidly[] = []
  const radice = (j: any) => (j && typeof j === 'object' && j.data && typeof j.data === 'object' && !Array.isArray(j.data)) ? j.data : (j || {})
  const sonda = async (chiamata: string, path: string, riassumi: (j: any) => any): Promise<SondaSidly> => {
    const s: SondaSidly = { chiamata, path, status: null, esito: '' }
    try {
      const g = await client.request('GET', path)
      s.status = g.status
      if (g.status >= 200 && g.status < 300) { s.esito = 'ok'; s.dettaglio = riassumi(g.json) }
      else { s.esito = 'rifiutata'; s.corpo_errore = String(g.testo || g.motivo || '').replace(/[\u0000-\u001f]+/g, ' ').slice(0, 600) }
    } catch (e: any) { s.esito = 'eccezione: ' + String(e?.message || e).slice(0, 160) }
    sonde.push(s)
    return s
  }
  const idenita = (j: any) => { const r = radice(j); return { imei_sidly: digits(r.imei ?? r.band?.imei) || null, user_id_sidly: digits(r.user_id ?? r.userId ?? r.id) || null, campi: Object.keys(r).slice(0, 25) } }
  const stats = (j: any) => { const p = parseStats(j, a.imei); return { punti: p.punti, righe: p.righe.length, da: p.da ? fmtSidlyData(p.da) : null, a: p.a ? fmtSidlyData(p.a) : null } }
  const s1 = await sonda('GET /patient/{imei_crm}', `/patient/${a.imei}`, idenita)
  const s2 = uid ? await sonda('GET /patient/{user_id}', `/patient/${uid}`, idenita) : null
  const s3 = await sonda('GET /patient/{imei_crm}/stats', `/patient/${a.imei}/stats?${q}`, stats)
  const s4 = uid ? await sonda('GET /patient/{user_id}/stats', `/patient/${uid}/stats?${q}`, stats) : null
  await sonda('GET /patientIntegrate/{imei_crm}', `/patientIntegrate/${a.imei}`, (j: any) => { const r = radice(j); return { registerDate: r.registerDate ?? null, imei_sidly: digits(r.imei) || null } })
  const imeiSidly = s2?.dettaglio?.imei_sidly || s1.dettaglio?.imei_sidly || null
  const conclusioni: string[] = []
  if (imeiSidly && imeiSidly !== a.imei) conclusioni.push(`Il portale lega il paziente all'IMEI ${imeiSidly}, diverso da quello del CRM (${a.imei}).`)
  if (s3.status !== null && s3.status >= 200 && s3.status < 300) conclusioni.push('/stats risponde con l\'IMEI del CRM: il ripiego sul user_id non serve.')
  else if (s4 && s4.status !== null && s4.status >= 200 && s4.status < 300) conclusioni.push('/stats NON risponde con l\'IMEI del CRM ma risponde con il user_id: il ripiego sul user_id risolve.')
  else conclusioni.push('/stats non risponde ne\' con l\'IMEI del CRM ne\' con il user_id (vedi corpo_errore): serve un altro percorso.')
  return { httpStatus: 200, result: { esito: 'ok', assistito_id: a.assistito_id, imei_crm: a.imei, sidly_user_id: uid, finestra_prova: `${fmtSidlyData(da)} - ${fmtSidlyData(a2)} (UTC)`,
    stato_db: st ? { backfill_da: st.backfill_da_ts != null ? fmtSidlyData(Number(st.backfill_da_ts)) : null, backfill_fino: st.backfill_fino_ts != null ? fmtSidlyData(Number(st.backfill_fino_ts)) : null, completo: st.completo_ts != null, ultimo_errore: st.ultimo_errore || null } : null,
    sonde, conclusioni } }
}

/** Data di registrazione del braccialetto su SiDLY (registerDate di /patientIntegrate/{imei}): mezzanotte UTC meno un giorno di margine. */
export async function dataRegistrazione(client: SidlyClient, imei: string, nowSec: number): Promise<{ ts: number | null; errore?: string }> {
  const g = await client.request('GET', `/patientIntegrate/${imei}`)
  if (g.status < 200 || g.status >= 300) return { ts: null, errore: `data di registrazione non letta (HTTP ${g.status})` }
  const j = g.json && typeof g.json === 'object' && g.json.data && typeof g.json.data === 'object' && !Array.isArray(g.json.data) ? g.json.data : g.json
  const raw = j?.registerDate
  let v = num(raw)
  if (v === null && typeof raw === 'string') { const t = Date.parse(raw); if (Number.isFinite(t)) v = Math.round(t / 1000) }
  if (v !== null && v > 1e12) v = Math.round(v / 1000)
  if (v === null || v < 946684800 || v > nowSec + 86400) return { ts: null, errore: 'data di registrazione non disponibile su SiDLY: indica una data di inizio' }
  return { ts: Math.floor(v / 86400) * 86400 - 86400 }
}

/**
 * Storico dalle misure di SiDLY. `da` = 'AAAA-MM-GG' oppure 'inizio' (per ogni assistito dalla data di registrazione del suo braccialetto).
 * Riprende dal cursore salvato; un assistito completato resta "aggiornato" per AGGIORNATO_S (nessuna chiamata); dopo, rilegge gli ultimi RILETTURA_S.
 */
export async function eseguiStorico(o: StoricoOpzioni): Promise<StoricoRisultato> {
  const cfg = sidlyConfigError(o.env)
  if (cfg) return { httpStatus: 503, result: { esito: 'errore', errore: cfg } }
  const nowSec = o.nowSec ?? Math.floor(Date.now() / 1000)
  const inizio = String(o.da || '').trim().toLowerCase() === 'inizio'
  let daSec = 0
  if (!inizio) {
    const d = dataToSec(o.da)
    if (d === null) return { httpStatus: 400, result: { esito: 'errore', errore: 'Data di inizio non valida (formato AAAA-MM-GG, oppure "inizio")' } }
    if (d > nowSec) return { httpStatus: 400, result: { esito: 'errore', errore: 'La data di inizio e\' nel futuro' } }
    if (nowSec - d > MAX_STORICO_S) return { httpStatus: 400, result: { esito: 'errore', errore: 'Periodo troppo lungo (massimo 10 anni)' } }
    daSec = d
  }
  const maxFinestre = Math.max(1, Math.min(o.maxFinestre ?? 6, 20))
  const maxRighe = Math.max(100, Math.min(o.maxRighe ?? 4000, 20000))
  // Senza assistito: tutti gli attuali e poi i loro braccialetti precedenti (le misure di un vecchio IMEI restano dell'assistito)
  const lista = o.assistitoId ? await assistitoTarget(o.db, o.assistitoId, o.imei) : await assistitiConPrecedenti(o.db)
  if (!lista.length) return { httpStatus: 404, result: { esito: 'errore', errore: o.assistitoId ? 'Assistito non trovato, non ATTIVO o senza IMEI' : 'Nessun assistito ATTIVO con IMEI' } }
  const client = new SidlyClient(o.env, o.fetchImpl)
  const avvisi: string[] = []
  const res: StoricoAssistito[] = []
  let finestreTot = 0, righeTot = 0

  // ANTEPRIMA: l'ultima settimana di al massimo 3 assistiti (stima il totale), nessuna scrittura (nemmeno la creazione delle tabelle).
  if (o.dryRun) {
    const campione = lista.slice(0, 3)
    if (lista.length > campione.length) avvisi.push(`Anteprima su ${campione.length} assistiti su ${lista.length} (le chiamate a SiDLY sono limitate per richiesta)`)
    for (const a of campione) {
      const r: StoricoAssistito = { assistito_id: a.assistito_id, imei: a.imei, nome: a.nome, finestre: 0, righe: 0, fino_a: null, completato: false, precedente: a.precedente }
      try {
        let daA = daSec
        if (inizio) {
          const d = await dataRegistrazione(client, a.imei, nowSec)
          if (d.ts === null) { r.errore = d.errore; res.push(r); continue }
          daA = d.ts
        }
        const campDa = Math.max(daA, nowSec - FINESTRA_S)
        const g = await leggiStats(client, o.db, a, `fromDate=${encodeURIComponent(fmtSidlyData(campDa))}&toDate=${encodeURIComponent(fmtSidlyData(nowSec - 1))}`)
        if (g.status < 200 || g.status >= 300) { r.errore = erroreSidly(g); res.push(r); continue }
        const p = parseStats(g.json, a.imei)
        const ev = await client.request('GET', `/patientIntegrateAlarm/${a.imei}`)
        const giorni = Math.max(1, (nowSec - daA) / 86400)
        const giorniCamp = Math.max(1, (nowSec - campDa) / 86400)
        r.anteprima = { finestra: `${fmtSidlyData(campDa)} - ${fmtSidlyData(nowSec)} (UTC, ultima settimana)`, punti: p.punti, righe: p.righe.length, da: p.da ? fmtSidlyData(p.da) : undefined, a: p.a ? fmtSidlyData(p.a) : undefined, passi: p.passi,
          eventi_trovati: ev.status >= 200 && ev.status < 300 ? parseAllarmi(ev.json, a.imei).length : undefined,
          inizio_da: fmtSidlyData(daA) + ' UTC', finestre_totali: Math.ceil((nowSec - daA) / FINESTRA_S),
          riepilogo: p.riepilogo, affidabilita: p.affidabilita,
          stima_righe_totali: Math.round(p.righe.length / giorniCamp * giorni), esempio: p.righe.slice(0, 3).map(x => ({ ts: fmtSidlyData(x.ts), hr: x.hr ?? null, spo2: x.spo2 ?? null, steps: x.steps ?? null, resp: x.resp ?? null })) }
        r.righe = p.righe.length
      } catch (e: any) { r.errore = String(e?.message || e).slice(0, 160) }
      res.push(r)
    }
    return { httpStatus: 200, result: { esito: 'anteprima', assistiti: res, avvisi, limiti: { max_finestre: maxFinestre, max_righe: maxRighe } } }
  }

  // ESECUZIONE
  try { await assicuraTabelle(o.db) } catch { return { httpStatus: 500, result: { esito: 'errore', errore: 'Impossibile preparare le tabelle della telemetria' } } }
  let tuttiCompleti = true
  const adesso = new Date(nowSec * 1000).toISOString()
  for (const a of lista) {
    const r: StoricoAssistito = { assistito_id: a.assistito_id, imei: a.imei, nome: a.nome, finestre: 0, righe: 0, fino_a: null, completato: false, eventi: 0, precedente: a.precedente }
    res.push(r)
    const st = await safeFirst(o.db, 'SELECT backfill_da_ts, backfill_fino_ts, registrato_ts, completo_ts FROM sidly_stato WHERE imei = ?', a.imei)
    let daA: number | null = inizio ? (st?.registrato_ts != null ? Number(st.registrato_ts) : null) : daSec
    const estende = st?.backfill_da_ts != null && daA !== null && daA < Number(st.backfill_da_ts)
    if (st?.backfill_fino_ts != null) r.fino_a = fmtSidlyData(Number(st.backfill_fino_ts))
    if (st?.backfill_da_ts != null) r.inizio_da = fmtSidlyData(Number(st.backfill_da_ts))
    // Gia' aggiornato da poco: nessuna chiamata.
    if (!estende && st?.completo_ts != null && nowSec - Number(st.completo_ts) < AGGIORNATO_S) { r.completato = true; r.aggiornato = true; continue }
    // Budget della richiesta finito: gli altri assistiti restano in coda per il passaggio successivo (nessuna chiamata).
    if (finestreTot >= maxFinestre || righeTot >= maxRighe) { tuttiCompleti = false; continue }
    if (daA === null) {
      const d = await dataRegistrazione(client, a.imei, nowSec)
      if (d.ts === null) { r.errore = d.errore; tuttiCompleti = false; continue }
      daA = d.ts
      try { await o.db.prepare(`INSERT INTO sidly_stato (imei,assistito_id,registrato_ts,updated_at) VALUES (?,?,?,?) ON CONFLICT(imei) DO UPDATE SET registrato_ts=excluded.registrato_ts, assistito_id=excluded.assistito_id, updated_at=excluded.updated_at`).bind(a.imei, a.assistito_id, daA, adesso).run() } catch { /* si rilegge al prossimo passaggio */ }
    }
    let da0: number = st?.backfill_da_ts != null ? Number(st.backfill_da_ts) : daA
    let cursore: number = st?.backfill_fino_ts != null ? Number(st.backfill_fino_ts) : daA
    if (st?.backfill_da_ts != null && daA < Number(st.backfill_da_ts)) { da0 = daA; cursore = daA } // periodo esteso all'indietro: si riparte (idempotente)
    else if (st?.completo_ts != null) cursore = Math.max(da0, cursore - RILETTURA_S) // aggiornamento: HRV e passi possono arrivare in ritardo
    r.fino_a = fmtSidlyData(cursore); r.inizio_da = fmtSidlyData(da0)
    let errore = ''
    while (nowSec - cursore >= MIN_FINESTRA_S) {
      if (finestreTot >= maxFinestre || righeTot >= maxRighe) break
      const fine = Math.min(cursore + FINESTRA_S, nowSec)
      let g
      try { g = await leggiStats(client, o.db, a, `fromDate=${encodeURIComponent(fmtSidlyData(cursore))}&toDate=${encodeURIComponent(fmtSidlyData(fine - 1))}`) }
      catch (e: any) { errore = String(e?.message || e).slice(0, 160); break }
      finestreTot++
      if (g.status < 200 || g.status >= 300) { errore = erroreSidly(g); break }
      const p = parseStats(g.json, a.imei)
      try {
        const st2: any[] = [...istruzioniMisure(o.db, p.righe)]
        // completo_ts a NULL: finche' non si e' arrivati a oggi (e importati gli allarmi) il cursore riprende esattamente da qui
        st2.push(o.db.prepare(`INSERT INTO sidly_stato (imei,assistito_id,backfill_da_ts,backfill_fino_ts,backfill_righe,ultimo_errore,completo_ts,updated_at) VALUES (?,?,?,?,?,NULL,NULL,?)
          ON CONFLICT(imei) DO UPDATE SET assistito_id=excluded.assistito_id, backfill_da_ts=excluded.backfill_da_ts, backfill_fino_ts=excluded.backfill_fino_ts,
            backfill_righe=COALESCE(backfill_righe,0)+excluded.backfill_righe, ultimo_errore=NULL, completo_ts=NULL, updated_at=excluded.updated_at`)
          .bind(a.imei, a.assistito_id, da0, fine, p.righe.length, adesso))
        await o.db.batch(st2)
      } catch { errore = 'Scrittura nel DB non riuscita'; break }
      cursore = fine; r.finestre++; r.righe += p.righe.length; righeTot += p.righe.length; r.fino_a = fmtSidlyData(cursore)
    }
    if (errore) {
      r.errore = errore
      try { await o.db.prepare(`INSERT INTO sidly_stato (imei,assistito_id,ultimo_errore,updated_at) VALUES (?,?,?,?) ON CONFLICT(imei) DO UPDATE SET ultimo_errore=excluded.ultimo_errore, updated_at=excluded.updated_at`).bind(a.imei, a.assistito_id, errore, adesso).run() } catch { /* solo diagnostica */ }
    }
    r.completato = !errore && nowSec - cursore < MIN_FINESTRA_S
    // Arrivati a oggi: allarmi (patientIntegrateAlarm), solo i nuovi (1 giorno di margine per gli aggiornamenti di gestione); poi l'assistito risulta aggiornato.
    if (r.completato) {
      let alOk = false
      try {
        const ev = await client.request('GET', `/patientIntegrateAlarm/${a.imei}`)
        if (ev.status >= 200 && ev.status < 300) {
          const ultimoApi = await safeFirst(o.db, `SELECT MAX(ts) AS m FROM sidly_eventi WHERE imei = ? AND origine = 'api'`, a.imei)
          const soglia = Math.max(daA, ultimoApi?.m ? Number(ultimoApi.m) - 86400 : 0)
          const tutti = parseAllarmi(ev.json, a.imei).filter(e => e.ts >= soglia)
          const nuovi = tutti
          if (nuovi.length) await o.db.batch(nuovi.map(e => istruzioneEvento(o.db, e, true)))
          r.eventi = nuovi.length
          alOk = true
        } else avvisi.push(`Allarmi di ${a.nome || a.imei} non letti (HTTP ${ev.status}): verranno ritentati al prossimo aggiornamento`)
      } catch { avvisi.push(`Allarmi di ${a.nome || a.imei} non importati: verranno ritentati al prossimo aggiornamento`) }
      if (alOk) { try { await o.db.prepare('UPDATE sidly_stato SET completo_ts = ? WHERE imei = ?').bind(nowSec, a.imei).run() } catch { /* ritenta al prossimo passaggio */ } }
    }
    if (!r.completato) tuttiCompleti = false
  }
  // Un braccialetto PRECEDENTE che SiDLY non riconosce (dispositivo sostituito/rimosso) non deve bloccare gli altri: avviso e si va avanti.
  for (const r of res) if (r.precedente && r.errore) { avvisi.push(`${r.nome}: ${r.errore} (braccialetto precedente, saltato)`); delete r.errore; r.completato = true }
  tuttiCompleti = res.every(r => r.completato)
  return { httpStatus: 200, result: { esito: 'eseguito', completato: tuttiCompleti, assistiti: res, righe_scritte: righeTot, finestre_eseguite: finestreTot, avvisi, limiti: { max_finestre: maxFinestre, max_righe: maxRighe } } }
}

// ─────────────────────────────────────────────────────────────────────────────
// «Ultime N misurazioni»: prova controllata, UN assistito per richiesta
// ─────────────────────────────────────────────────────────────────────────────
/** Istanti gia' nel DB per un IMEI e un periodo: tutti, e solo quelli che sono misurazioni vere (con un valore fisiologico). */
async function righeNelDb(db: any, imei: string, da: number, a: number): Promise<{ tutti: Set<number>; vitali: Set<number> }> {
  const rows = await safeAll(db, `SELECT ts, CASE WHEN ${VITALE_SQL} THEN 1 ELSE 0 END AS v FROM sidly_misure WHERE imei = ? AND ts >= ? AND ts < ?`, imei, da, a)
  return { tutti: new Set(rows.map((x: any) => Number(x.ts))), vitali: new Set(rows.filter((x: any) => Number(x.v) === 1).map((x: any) => Number(x.ts))) }
}

/** Massimo di misurazioni (istanti) richiedibili per assistito in questa modalita'. */
export const ULTIME_MAX = 5000
/** Senza data di registrazione la ricerca all'indietro si ferma a questo periodo. */
export const ULTIME_SENZA_REGISTRAZIONE_S = 365 * 86400
/** Anteprima: finestre settimanali sondate all'indietro per trovare l'ULTIMA misura dell'assistito (anche se ferma da settimane o mesi). */
export const ULTIME_SONDA_MAX = 20

export interface UltimeOpzioni {
  db: any; env: SidlyEnv; ultime: number; assistitoId: number; dryRun: boolean
  /** Ripresa: inizio della finestra piu' vecchia gia' letta e righe gia' raccolte (restituiti dalla richiesta precedente). */
  primaDi?: number; raccolte?: number
  /** Braccialetto PRECEDENTE dell'assistito da leggere invece dell'attuale. */
  imei?: string
  nowSec?: number; fetchImpl?: Fetch; maxFinestre?: number
}

/**
 * Importa le ULTIME `ultime` misurazioni NUOVE di un assistito (una misurazione = un istante, cioe' una riga di sidly_misure):
 * quelle gia' presenti nel DB non contano e non si riscrivono, quindi a ogni rilancio si aggiungono le N successive partendo dalla piu' recente.
 * Legge da SiDLY a ritroso a finestre di 7 giorni (solo GET) e si ferma quando ha N righe nuove o arriva alla data di attivazione
 * del braccialetto: se le misurazioni nuove sono meno di N, prende solo quelle. Le righe in eccesso della finestra piu' vecchia sono scartate.
 * NON tocca il cursore dello storico completo (backfill_*): lo storico «dall'inizio» resta possibile dopo, senza duplicati.
 * Anteprima (dryRun): solo l'ultima settimana, nessuna scrittura.
 */
export async function eseguiUltime(o: UltimeOpzioni): Promise<StoricoRisultato> {
  const err = (httpStatus: number, errore: string): StoricoRisultato => ({ httpStatus, result: { esito: 'errore', errore } })
  const cfg = sidlyConfigError(o.env)
  if (cfg) return err(503, cfg)
  const nowSec = o.nowSec ?? Math.floor(Date.now() / 1000)
  const N = o.ultime
  if (typeof N !== 'number' || !Number.isInteger(N) || N < 1 || N > ULTIME_MAX) return err(400, `Numero di misurazioni non valido (da 1 a ${ULTIME_MAX})`)
  const gia = o.raccolte ?? 0
  if (!Number.isInteger(gia) || gia < 0 || gia >= N) return err(400, 'Valore "raccolte" non valido')
  const fineIniziale = o.primaDi ?? nowSec
  if (!Number.isInteger(fineIniziale) || fineIniziale <= 0 || fineIniziale > nowSec || nowSec - fineIniziale > MAX_STORICO_S) return err(400, 'Valore "prima_di" non valido')
  const lista = await assistitoTarget(o.db, o.assistitoId, o.imei)
  if (!lista.length) return err(404, o.imei ? 'Assistito non trovato, non ATTIVO o IMEI non registrato come braccialetto precedente' : 'Assistito non trovato, non ATTIVO o senza IMEI')
  const a = lista[0]
  const client = new SidlyClient(o.env, o.fetchImpl)
  const avvisi: string[] = []
  const r: StoricoAssistito = { assistito_id: a.assistito_id, imei: a.imei, nome: a.nome, finestre: 0, righe: 0, fino_a: null, completato: false, precedente: a.precedente }
  // Anteprima: si va indietro finche' si trova la prima settimana con misure (l'ultima misura vera dell'assistito), senza scrivere nulla.
  const maxFinestre = o.dryRun ? ULTIME_SONDA_MAX : Math.max(1, Math.min(o.maxFinestre ?? 8, 20))
  const adesso = new Date(nowSec * 1000).toISOString()
  if (!o.dryRun) { try { await assicuraTabelle(o.db) } catch { return err(500, 'Impossibile preparare le tabelle della telemetria') } }

  // Limite della ricerca all'indietro: data di attivazione del braccialetto (se SiDLY la fornisce).
  let registrato: number | null = null
  let motivoReg = ''
  try { const d = await dataRegistrazione(client, a.imei, nowSec); registrato = d.ts; motivoReg = d.errore || '' } catch (e: any) { motivoReg = String(e?.message || e).slice(0, 120) }
  if (registrato === null) avvisi.push(`${a.nome || a.imei}: ${motivoReg || 'data di registrazione non disponibile'}. La ricerca e' limitata agli ultimi 12 mesi.`)
  const pavimento = registrato ?? (nowSec - ULTIME_SENZA_REGISTRAZIONE_S)

  let fine = fineIniziale
  let raccolte = gia
  const nuove: Misura[] = []
  let errore = ''
  let p0: StatsParsed | null = null
  let inizioPrima = fine
  let finePrima = fine
  let ultimaVuota: { p: StatsParsed; inizio: number; fine: number } | null = null
  let giaNelDb = 0
  let nuoveSettimana = 0
  let misurazioniNuove = 0
  while (fine - pavimento >= MIN_FINESTRA_S && raccolte < N && r.finestre < maxFinestre) {
    const inizio = Math.max(pavimento, fine - FINESTRA_S)
    let g
    try { g = await leggiStats(client, o.db, a, `fromDate=${encodeURIComponent(fmtSidlyData(inizio))}&toDate=${encodeURIComponent(fmtSidlyData(fine - 1))}`) }
    catch (e: any) { errore = String(e?.message || e).slice(0, 160); break }
    r.finestre++
    if (g.status < 200 || g.status >= 300) { errore = erroreSidly(g); break }
    const p = parseStats(g.json, a.imei)
    // Anteprima: una settimana senza misure non e' un risultato, si prosegue all'indietro fino all'ultima misura.
    if (o.dryRun && !p.vitali) { ultimaVuota = { p, inizio, fine }; fine = inizio; continue }
    if (!p0) { p0 = p; inizioPrima = inizio; finePrima = fine }
    // Si contano solo le misurazioni VERE (con un valore fisiologico) NON ancora nel DB: un rilancio aggiunge N misurazioni nuove,
    // saltando quelle gia' caricate. Le righe di soli passi non contano per N ma si scrivono (servono ai passi/giorno).
    const inDb = p.righe.length ? await righeNelDb(o.db, a.imei, inizio, fine) : { tutti: new Set<number>(), vitali: new Set<number>() }
    const presenti = inDb.tutti
    const vit = p.righe.filter(eVitale)
    giaNelDb += vit.filter(x => inDb.vitali.has(x.ts)).length
    nuoveSettimana += vit.filter(x => !inDb.vitali.has(x.ts)).length
    // dal piu' recente al piu' vecchio: si tengono solo le righe nuove che servono per arrivare a N
    const candidate = vit.filter(x => !inDb.vitali.has(x.ts)).sort((x, y) => y.ts - x.ts)
    const prese = candidate.slice(0, N - raccolte)
    const tagliata = candidate.length > prese.length
    const taglio = tagliata ? prese[prese.length - 1].ts : 0
    nuove.push(...prese, ...p.righe.filter(x => !eVitale(x) && !presenti.has(x.ts) && (!tagliata || x.ts >= taglio)))
    raccolte += prese.length
    misurazioniNuove += prese.length
    fine = inizio
    if (o.dryRun) break
  }
  if (o.dryRun && !p0 && ultimaVuota) { p0 = ultimaVuota.p; inizioPrima = ultimaVuota.inizio; finePrima = ultimaVuota.fine }
  const completato = !errore && (raccolte >= N || fine - pavimento < MIN_FINESTRA_S)
  r.raccolte_totali = raccolte
  r.righe = nuove.length
  r.misurazioni = misurazioniNuove
  r.motivo_fine = errore ? undefined : raccolte >= N ? 'richieste' : fine - pavimento < MIN_FINESTRA_S ? 'inizio' : 'limite'
  if (nuove.length) { const t = nuove.map(x => x.ts); r.al = fmtSidlyData(Math.max(...t)); r.dal = fmtSidlyData(Math.min(...t)) }

  if (o.dryRun) {
    if (!errore && p0) {
      let eventi: number | undefined
      try {
        const ev = await client.request('GET', `/patientIntegrateAlarm/${a.imei}`)
        if (ev.status >= 200 && ev.status < 300) eventi = parseAllarmi(ev.json, a.imei).filter(e => e.ts >= pavimento).length
      } catch { /* l'anteprima resta valida senza allarmi */ }
      // Stima del disponibile: dalla settimana con dati (non da oggi) fino all'attivazione del braccialetto.
      const giorni = Math.max(1, (finePrima - pavimento) / 86400)
      const giorniCamp = Math.max(1, (finePrima - inizioPrima) / 86400)
      const stima = Math.round(p0.righe.length / giorniCamp * giorni)
      const silenzio = p0.a_vitale ? Math.max(0, Math.floor((nowSec - p0.a_vitale) / 86400)) : undefined
      if (!p0.vitali) avvisi.push(`${a.nome || a.imei}: nessuna misura trovata su SiDLY nelle ultime ${r.finestre} settimane controllate.`)
      const nelDb = Number((await safeFirst(o.db, `SELECT COUNT(*) AS n FROM sidly_misure WHERE imei = ? AND ${VITALE_SQL}`, a.imei))?.n) || 0
      r.anteprima = { finestra: `${fmtSidlyData(inizioPrima)} - ${fmtSidlyData(finePrima)} (UTC, ${finePrima < fineIniziale ? 'ultima settimana con misure' : 'ultima settimana'})`, punti: p0.punti, righe: p0.vitali,
        ultima_misura: p0.a_vitale ? fmtSidlyData(p0.a_vitale) + ' UTC' : undefined, silenzio_giorni: silenzio,
        da: p0.da ? fmtSidlyData(p0.da) : undefined, a: p0.a ? fmtSidlyData(p0.a) : undefined, passi: p0.passi, riepilogo: p0.riepilogo, affidabilita: p0.affidabilita, eventi_trovati: eventi,
        inizio_da: registrato !== null ? fmtSidlyData(registrato) + ' UTC' : undefined, stima_righe_totali: stima, gia_nel_db: nelDb, nuove_settimana: nuoveSettimana,
        ultime_stima: Math.min(N, Math.max(nuoveSettimana, stima - nelDb, 0)) }
    }
    if (errore) r.errore = errore
    return { httpStatus: 200, result: { esito: 'anteprima', assistiti: [r], avvisi, limiti: { max_finestre: maxFinestre, max_righe: N } } }
  }

  // ESECUZIONE: scrive le righe raccolte (un solo gruppo di batch) solo se non ci sono stati errori
  if (!errore && nuove.length) {
    try {
      const st = istruzioniMisure(o.db, nuove)
      for (let i = 0; i < st.length; i += 50) await o.db.batch(st.slice(i, i + 50))
    } catch { errore = 'Scrittura nel DB non riuscita' }
  }
  // Allarmi: solo quando ha finito, e solo dal punto piu' vecchio delle misure tenute in poi
  if (completato && !errore) {
    const soglia = raccolte >= N && nuove.length ? Math.min(...nuove.map(x => x.ts)) : pavimento
    try {
      const ev = await client.request('GET', `/patientIntegrateAlarm/${a.imei}`)
      if (ev.status >= 200 && ev.status < 300) {
        const tutti = parseAllarmi(ev.json, a.imei).filter(e => e.ts >= soglia)
        if (tutti.length) await o.db.batch(tutti.map(e => istruzioneEvento(o.db, e, true)))
        r.eventi = tutti.length
      } else avvisi.push(`Allarmi di ${a.nome || a.imei} non letti (HTTP ${ev.status})`)
    } catch { avvisi.push(`Allarmi di ${a.nome || a.imei} non importati`) }
  }
  // Stato: solo data di registrazione ed eventuale errore; il cursore dello storico completo NON viene toccato
  try {
    await o.db.prepare(`INSERT INTO sidly_stato (imei,assistito_id,registrato_ts,ultimo_errore,updated_at) VALUES (?,?,?,?,?)
      ON CONFLICT(imei) DO UPDATE SET assistito_id=excluded.assistito_id, registrato_ts=COALESCE(excluded.registrato_ts,registrato_ts), ultimo_errore=excluded.ultimo_errore, updated_at=excluded.updated_at`)
      .bind(a.imei, a.assistito_id, registrato, errore || null, adesso).run()
  } catch { /* solo informativo */ }
  if (errore) r.errore = errore
  r.completato = completato
  if (!completato && !errore) r.continua = { prima_di: fine, raccolte }
  return { httpStatus: 200, result: { esito: 'eseguito', completato, assistiti: [r], righe_scritte: errore ? 0 : nuove.length, finestre_eseguite: r.finestre, avvisi, limiti: { max_finestre: maxFinestre, max_righe: N } } }
}

// ─────────────────────────────────────────────────────────────────────────────
// «Aggiorna con le misure nuove»: da oggi a ritroso fino alle misure GIA' caricate
// ─────────────────────────────────────────────────────────────────────────────
export interface AggiornaOpzioni {
  db: any; env: SidlyEnv; assistitoId: number; dryRun: boolean
  /** Ripresa: la ricerca continua sotto questo istante (restituito dalla richiesta precedente). */
  primaDi?: number
  nowSec?: number; fetchImpl?: Fetch; maxFinestre?: number
}

/**
 * Per UN assistito (braccialetto attuale): legge da SiDLY (solo GET /stats) da ADESSO a ritroso, a finestre di 7 giorni, e scrive le
 * misure che nel DB non ci sono. Si ferma alla prima finestra che contiene misurazioni gia' caricate (quindi 1-2 chiamate se si e'
 * aggiornato da poco): serve a tenere aggiornato l'archivio senza rileggerlo tutto. Richiede che l'assistito abbia gia' misure nel DB
 * (primo caricamento con «ultime N» o «dall'inizio»). Non tocca il cursore dello storico completo. Le righe gia' presenti restano com'erano
 * (nessun valore sovrascritto con altro che non sia il dato identico di SiDLY). Anteprima (dryRun): una sola settimana, nessuna scrittura.
 */
export async function eseguiAggiorna(o: AggiornaOpzioni): Promise<StoricoRisultato> {
  const err = (httpStatus: number, errore: string): StoricoRisultato => ({ httpStatus, result: { esito: 'errore', errore } })
  const cfg = sidlyConfigError(o.env)
  if (cfg) return err(503, cfg)
  const nowSec = o.nowSec ?? Math.floor(Date.now() / 1000)
  const fineIniziale = o.primaDi ?? nowSec
  if (!Number.isInteger(fineIniziale) || fineIniziale <= 0 || fineIniziale > nowSec || nowSec - fineIniziale > MAX_STORICO_S) return err(400, 'Valore "prima_di" non valido')
  const lista = await assistitoTarget(o.db, o.assistitoId)
  if (!lista.length) return err(404, 'Assistito non trovato, non ATTIVO o senza IMEI')
  const a = lista[0]
  const r: StoricoAssistito = { assistito_id: a.assistito_id, imei: a.imei, nome: a.nome, finestre: 0, righe: 0, fino_a: null, completato: false }
  const avvisi: string[] = []
  const esito = o.dryRun ? 'anteprima' : 'eseguito'
  const maxFinestre = o.dryRun ? 1 : Math.max(1, Math.min(o.maxFinestre ?? 8, 20))
  const chiudi = (): StoricoRisultato => ({ httpStatus: 200, result: { esito, completato: r.completato, assistiti: [r], righe_scritte: o.dryRun ? undefined : r.righe, finestre_eseguite: r.finestre, avvisi, limiti: { max_finestre: maxFinestre, max_righe: 0 } } })
  const ultima = await safeFirst(o.db, `SELECT MAX(ts) AS m, COUNT(*) AS n FROM sidly_misure WHERE imei = ? AND ${VITALE_SQL}`, a.imei)
  const ultimaDb = ultima && ultima.m !== null && ultima.m !== undefined ? Number(ultima.m) : null
  if (ultimaDb === null) {
    r.errore = 'Nessuna misura nel DB per questo assistito: fai prima il primo caricamento («Ultime N» oppure «Dall\'inizio»).'
    r.completato = true
    return chiudi()
  }
  // Si rilegge qualche giorno prima dell'ultima misura nel DB: HRV e passi possono arrivare in ritardo.
  const pavimento = Math.max(1, ultimaDb - RILETTURA_S)
  const giorniScoperti = Math.max(0, Math.round((nowSec - ultimaDb) / 86400 * 10) / 10)
  if (!o.dryRun) { try { await assicuraTabelle(o.db) } catch { return err(500, 'Impossibile preparare le tabelle della telemetria') } }
  const client = new SidlyClient(o.env, o.fetchImpl)
  const adesso = new Date(nowSec * 1000).toISOString()

  let fine = fineIniziale
  let errore = ''
  let trovate = false
  const nuove: Misura[] = []
  let misurazioni = 0
  let gia = 0, nuoveSett = 0, primaInizio = fine, primaFine = fine
  let p0: StatsParsed | null = null
  while (fine > pavimento && r.finestre < maxFinestre) {
    const inizio = Math.max(pavimento, fine - FINESTRA_S)
    let g
    try { g = await leggiStats(client, o.db, a, `fromDate=${encodeURIComponent(fmtSidlyData(inizio))}&toDate=${encodeURIComponent(fmtSidlyData(fine - 1))}`) }
    catch (e: any) { errore = String(e?.message || e).slice(0, 160); break }
    r.finestre++
    if (g.status < 200 || g.status >= 300) { errore = erroreSidly(g); break }
    const p = parseStats(g.json, a.imei)
    if (!p0) { p0 = p; primaInizio = inizio; primaFine = fine }
    const inDb = await righeNelDb(o.db, a.imei, inizio, fine)
    const vit = p.righe.filter(eVitale)
    gia += vit.filter(x => inDb.vitali.has(x.ts)).length
    const daScrivere = p.righe.filter(x => !inDb.tutti.has(x.ts))
    nuoveSett += vit.filter(x => !inDb.vitali.has(x.ts)).length
    nuove.push(...daScrivere)
    misurazioni += daScrivere.filter(eVitale).length
    // Finestra con misurazioni gia' caricate: da qui in poi l'archivio e' a posto, si ferma.
    if (inDb.vitali.size > 0) { trovate = true; fine = inizio; break }
    fine = inizio
  }
  const completato = !errore && (trovate || fine <= pavimento)
  r.misurazioni = misurazioni
  r.motivo_fine = errore ? undefined : trovate ? 'gia_caricate' : completato ? 'inizio' : 'limite'
  r.righe = nuove.length
  if (nuove.length) { const t = nuove.map(x => x.ts); r.al = fmtSidlyData(Math.max(...t)); r.dal = fmtSidlyData(Math.min(...t)) }

  if (o.dryRun) {
    if (!errore && p0) {
      const giorniCamp = Math.max(1, (primaFine - primaInizio) / 86400)
      const stima = giorniScoperti <= giorniCamp ? nuoveSett : Math.round(nuoveSett / giorniCamp * giorniScoperti)
      r.anteprima = { finestra: `${fmtSidlyData(primaInizio)} - ${fmtSidlyData(primaFine)} (UTC, settimana piu' recente)`, punti: p0.punti, righe: p0.vitali, passi: p0.passi, riepilogo: p0.riepilogo, affidabilita: p0.affidabilita,
        ultima_misura: p0.a_vitale ? fmtSidlyData(p0.a_vitale) + ' UTC' : undefined, silenzio_giorni: p0.a_vitale ? Math.max(0, Math.floor((nowSec - p0.a_vitale) / 86400)) : undefined,
        ultima_nel_db: fmtSidlyData(ultimaDb) + ' UTC', giorni_scoperti: giorniScoperti, gia_settimana: gia, nuove_settimana: nuoveSett, stima_righe_totali: stima, ultime_stima: stima }
    }
    if (errore) r.errore = errore
    return chiudi()
  }

  if (!errore && nuove.length) {
    try {
      const st = istruzioniMisure(o.db, nuove)
      for (let i = 0; i < st.length; i += 50) await o.db.batch(st.slice(i, i + 50))
    } catch { errore = 'Scrittura nel DB non riuscita' }
  }
  // Allarmi: solo quando ha finito, dal punto coperto in poi
  if (completato && !errore) {
    try {
      const ev = await client.request('GET', `/patientIntegrateAlarm/${a.imei}`)
      if (ev.status >= 200 && ev.status < 300) {
        const tutti = parseAllarmi(ev.json, a.imei).filter(e => e.ts >= pavimento)
        if (tutti.length) await o.db.batch(tutti.map(e => istruzioneEvento(o.db, e, true)))
        r.eventi = tutti.length
      } else avvisi.push(`Allarmi di ${a.nome || a.imei} non letti (HTTP ${ev.status})`)
    } catch { avvisi.push(`Allarmi di ${a.nome || a.imei} non importati`) }
  }
  try {
    await o.db.prepare(`INSERT INTO sidly_stato (imei,assistito_id,ultimo_errore,updated_at) VALUES (?,?,?,?)
      ON CONFLICT(imei) DO UPDATE SET assistito_id=excluded.assistito_id, ultimo_errore=excluded.ultimo_errore, updated_at=excluded.updated_at`)
      .bind(a.imei, a.assistito_id, errore || null, adesso).run()
  } catch { /* solo informativo */ }
  if (errore) { r.errore = errore; r.righe = 0; r.misurazioni = 0 }
  r.completato = completato
  if (!completato && !errore) r.continua = { prima_di: fine, raccolte: 0 }
  return chiudi()
}

// ─────────────────────────────────────────────────────────────────────────────
// «Aggiorna l'affidabilita'» sulle misure GIA' presenti nel DB (nessuna riga nuova)
// ─────────────────────────────────────────────────────────────────────────────
export interface AffidOpzioni {
  db: any; env: SidlyEnv; assistitoId: number; dryRun: boolean
  /** Ripresa: la ricerca continua sotto questo istante (restituito dalla richiesta precedente). */
  primaDi?: number
  /** Braccialetto PRECEDENTE dell'assistito da aggiornare invece dell'attuale. */
  imei?: string
  nowSec?: number; fetchImpl?: Fetch; maxFinestre?: number
}

/**
 * Per UN assistito: rilegge da SiDLY (solo GET /stats) le settimane in cui ci sono misure nel DB senza indice di affidabilita'
 * e aggiorna SOLO quelle righe (hr_q, spo2_q, affid). Non inserisce righe nuove, non sovrascrive valori gia' presenti
 * (UPDATE ... WHERE affid IS NULL, hr_q/spo2_q solo se vuoti) e non tocca il cursore dello storico. Le settimane senza righe da
 * aggiornare non vengono nemmeno richieste a SiDLY, quindi un rilancio e' economico. Se SiDLY non indica l'affidabilita' per un
 * istante, la riga resta com'e' (mai inventata).
 * Anteprima (dryRun): una sola settimana (la piu' recente con righe da aggiornare), nessuna scrittura, nemmeno la migrazione della colonna.
 */
export async function eseguiAffidabilita(o: AffidOpzioni): Promise<StoricoRisultato> {
  const err = (httpStatus: number, errore: string): StoricoRisultato => ({ httpStatus, result: { esito: 'errore', errore } })
  const cfg = sidlyConfigError(o.env)
  if (cfg) return err(503, cfg)
  const nowSec = o.nowSec ?? Math.floor(Date.now() / 1000)
  const lista = await assistitoTarget(o.db, o.assistitoId, o.imei)
  if (!lista.length) return err(404, o.imei ? 'Assistito non trovato, non ATTIVO o IMEI non registrato come braccialetto precedente' : 'Assistito non trovato, non ATTIVO o senza IMEI')
  const a = lista[0]
  const avvisi: string[] = []
  const r: StoricoAssistito = { assistito_id: a.assistito_id, imei: a.imei, nome: a.nome, finestre: 0, righe: 0, fino_a: null, completato: false, precedente: a.precedente }
  const esito = o.dryRun ? 'anteprima' : 'eseguito'
  const fine_ = (): StoricoRisultato => ({ httpStatus: 200, result: { esito, completato: r.completato, assistiti: [r], righe_scritte: o.dryRun ? undefined : r.righe, finestre_eseguite: r.finestre, avvisi, limiti: { max_finestre: maxFinestre, max_righe: 0 } } })
  const maxFinestre = o.dryRun ? 1 : Math.max(1, Math.min(o.maxFinestre ?? 8, 20))
  if (!o.dryRun) { try { await assicuraTabelle(o.db) } catch { return err(500, 'Impossibile preparare le tabelle della telemetria') } }

  const tab = await safeFirst(o.db, `SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table' AND name='sidly_misure'`)
  if (!tab || Number(tab.n) < 1) { r.errore = 'Nessuna misura nel DB per questo assistito: importa prima le misure.'; return fine_() }
  const colonna = Number((await safeFirst(o.db, `SELECT COUNT(*) AS n FROM pragma_table_info('sidly_misure') WHERE name = 'affid'`))?.n) >= 1
  const rg = await safeFirst(o.db, 'SELECT MIN(ts) AS dal, MAX(ts) AS al, COUNT(*) AS n FROM sidly_misure WHERE imei = ?', a.imei)
  const nTot = Number(rg?.n) || 0
  if (!nTot) { r.errore = 'Nessuna misura nel DB per questo assistito: importa prima le misure.'; r.completato = true; return fine_() }
  const dal = Number(rg.dal), al = Number(rg.al)
  // Prima della migrazione (anteprima) la colonna puo' non esistere: tutte le righe risultano senza affidabilita'.
  const condNull = colonna ? ` AND affid IS NULL AND ${VITALE_SQL}` : ` AND ${VITALE_SQL}`
  const senza = Number((await safeFirst(o.db, `SELECT COUNT(*) AS n FROM sidly_misure WHERE imei = ?${condNull}`, a.imei))?.n) || 0
  const finestreTot = Math.max(1, Math.ceil((al - dal + 1) / FINESTRA_S))
  const client = new SidlyClient(o.env, o.fetchImpl)

  let fine = o.primaDi ?? (al + 1)
  if (!Number.isInteger(fine) || fine <= 0 || fine > al + 1) return err(400, 'Valore "prima_di" non valido')
  let errore = ''
  let aggiornate = 0
  while (r.finestre < maxFinestre && fine > dal) {
    // salta i periodi senza righe da aggiornare: niente chiamate inutili a SiDLY
    const m = await safeFirst(o.db, `SELECT MAX(ts) AS m FROM sidly_misure WHERE imei = ? AND ts >= ? AND ts < ?${condNull}`, a.imei, dal, fine)
    if (!m || m.m === null || m.m === undefined) { fine = dal; break }
    const top = Number(m.m) + 1
    const inizio = Math.max(dal, top - FINESTRA_S)
    let g
    try { g = await leggiStats(client, o.db, a, `fromDate=${encodeURIComponent(fmtSidlyData(inizio))}&toDate=${encodeURIComponent(fmtSidlyData(top - 1))}`) }
    catch (e: any) { errore = String(e?.message || e).slice(0, 160); break }
    r.finestre++
    if (g.status < 200 || g.status >= 300) { errore = erroreSidly(g); break }
    const p = parseStats(g.json, a.imei)
    const presenti = new Set<number>((await safeAll(o.db, `SELECT ts FROM sidly_misure WHERE imei = ? AND ts >= ? AND ts < ?${condNull}`, a.imei, inizio, top)).map((x: any) => Number(x.ts)))
    const ups = p.righe.filter(x => presenti.has(x.ts) && typeof x.affid === 'number' && Number.isInteger(x.ts))
    if (o.dryRun) {
      r.anteprima = { finestra: `${fmtSidlyData(inizio)} - ${fmtSidlyData(top)} (UTC, settimana piu' recente con misure da aggiornare)`, punti: p.punti, righe: p.righe.length, passi: p.passi,
        affidabilita: p.affidabilita, riepilogo: p.riepilogo,
        affid_db: { righe: nTot, senza_affidabilita: senza, dal: fmtSidlyData(dal) + ' UTC', al: fmtSidlyData(al) + ' UTC', finestre_totali: finestreTot, colonna_presente: colonna },
        affid_finestra: { righe_db: presenti.size, da_sidly: p.righe.length, da_aggiornare: ups.length } }
      return fine_()
    }
    if (ups.length) {
      try {
        const st = ups.map(u => o.db.prepare(`UPDATE sidly_misure SET affid=${sqlNum(u.affid)}, hr_q=COALESCE(hr_q,${sqlNum(u.hr_q)}), spo2_q=COALESCE(spo2_q,${sqlNum(u.spo2_q)}) WHERE imei='${a.imei}' AND ts=${u.ts} AND affid IS NULL`))
        for (let i = 0; i < st.length; i += 50) await o.db.batch(st.slice(i, i + 50))
        aggiornate += ups.length
      } catch { errore = 'Scrittura nel DB non riuscita'; break }
    }
    fine = inizio
  }
  if (o.dryRun) {
    // nessuna riga da aggiornare (o errore): anteprima senza finestra
    r.anteprima = { finestra: '-', punti: {}, righe: 0, passi: { dichiarato: null, somma_punti: 0, dailyTarget: null },
      affid_db: { righe: nTot, senza_affidabilita: senza, dal: fmtSidlyData(dal) + ' UTC', al: fmtSidlyData(al) + ' UTC', finestre_totali: finestreTot, colonna_presente: colonna } }
    if (errore) r.errore = errore
    else r.completato = true
    return fine_()
  }
  const resto = !errore && fine > dal ? await safeFirst(o.db, 'SELECT MAX(ts) AS m FROM sidly_misure WHERE imei = ? AND ts >= ? AND ts < ? AND affid IS NULL', a.imei, dal, fine) : null
  r.completato = !errore && !(resto && resto.m !== null && resto.m !== undefined)
  r.righe = errore ? 0 : aggiornate
  if (errore) r.errore = errore
  else if (!r.completato) r.continua = { prima_di: fine, raccolte: aggiornate }
  return fine_()
}

// ─────────────────────────────────────────────────────────────────────────────
// Stato e report (sola lettura)
// ─────────────────────────────────────────────────────────────────────────────
export async function statoTelemetria(db: any, nowSec: number = Math.floor(Date.now() / 1000)) {
  const attivi = await assistitiAttivi(db)
  const prec = await imeiPrecedenti(db)
  const lista: Array<AssistitoTel & { id_ass: number }> = []
  for (const a of attivi) for (const im of tuttiImei(a.imei, prec, a.assistito_id)) lista.push({ ...a, imei: im, id_ass: a.assistito_id })
  const stati = await safeAll(db, 'SELECT * FROM sidly_stato')
  const byImei = new Map<string, any>(stati.map((s: any) => [String(s.imei), s]))
  const tabelle = (await safeFirst(db, `SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table' AND name IN ('sidly_misure','sidly_eventi','sidly_stato')`))?.n === 3
  const ranges: any[] = []
  if (tabelle && lista.length) {
    for (let i = 0; i < lista.length; i += 40) {
      const part = lista.slice(i, i + 40)
      try {
        const rs = await db.batch(part.map(a => db.prepare(`SELECT MIN(CASE WHEN ${VITALE_SQL} THEN ts END) AS dal, MAX(CASE WHEN ${VITALE_SQL} THEN ts END) AS al, COALESCE(SUM(CASE WHEN ${VITALE_SQL} THEN 1 ELSE 0 END),0) AS n, COUNT(*) AS n_tot FROM sidly_misure WHERE imei = ?`).bind(a.imei)))
        part.forEach((a, j) => ranges.push({ imei: a.imei, ...((rs[j]?.results || [])[0] || {}) }))
      } catch { /* senza range */ }
    }
  }
  const rg = new Map<string, any>(ranges.map(r => [r.imei, r]))
  const fm = (s: any) => (s ? fmtSidlyData(Number(s)) + ' UTC' : null)
  return {
    tabelle_presenti: tabelle,
    assistiti: attivi.map(a => {
      const ims = tuttiImei(a.imei, prec, a.assistito_id)
      const s = byImei.get(a.imei) || {}
      // Le misure dell'assistito sono la somma di tutti i suoi braccialetti (attuale + precedenti).
      const rr = ims.map(i => rg.get(i)).filter(Boolean)
      const dal = rr.map(x => Number(x.dal)).filter(x => x > 0), al = rr.map(x => Number(x.al)).filter(x => x > 0)
      return {
        assistito_id: a.assistito_id, imei: a.imei, nome: a.nome,
        imei_precedenti: ims.slice(1),
        // nessun dato arriva dai braccialetti: tutto e' letto da SiDLY con le API
        misure_totali: rr.reduce((t, x) => t + (Number(x.n) || 0), 0), righe_totali: rr.reduce((t, x) => t + (Number(x.n_tot) || 0), 0), misure_dal: dal.length ? fm(Math.min(...dal)) : null, misure_al: al.length ? fm(Math.max(...al)) : null,
        storico_fino_a: fm(s.backfill_fino_ts), righe_storico: s.backfill_righe ?? 0, errore: s.ultimo_errore || null,
      }
    }),
  }
}

/** Come si interpretano i passi di un punto: 'somma' = passi dell'intervallo (si sommano nel giorno), 'max' = contatore progressivo del giorno. Da verificare con l'anteprima dello storico. */
export const PASSI_MODO: 'somma' | 'max' = 'somma'
const METRICHE = [['hr', 'Frequenza cardiaca (bpm)'], ['spo2', 'SpO2 (%)'], ['sdnn', 'HRV SDNN (ms)'], ['rmssd', 'HRV RMSSD (ms)'], ['resp', 'Frequenza respiratoria (atti/min)'], ['temp', 'Temperatura cutanea (C)'], ['hr_rest', 'FC a riposo (bpm)']] as const
const OFFSET_GIORNO_S = 7200 // giorno "italiano" approssimato (UTC+2): serve solo a raggruppare i passi per giorno

export interface StatMetrica { n: number; media: number | null; min: number | null; max: number | null; sd: number | null }
export interface RigaReport { assistito_id: number; imei: string; nome: string; /** braccialetti sommati (attuale + precedenti) e misure del periodo prima del filtro di affidabilita' */ imei_considerati?: number; misure_periodo?: number; misure_incluse?: number; misure_senza_affid?: number; /** primo e ultimo istante delle misure del periodo */ misure_dal?: string; misure_al?: string; giorni_con_dati: number; punti: number; passi_medi_giorno: number | null; metriche: Record<string, StatMetrica> }

/**
 * Medie per assistito e di coorte. `affidMin` (0-3) e' la soglia minima dell'indice di affidabilita' della misura:
 *  0 = tutte le misure (anche quelle senza indice); 1 = solo indice 1, 2, 3; 2 = solo 2 e 3; 3 = solo 3 (ottima).
 * L'indice di una misura e' il livello PIU' BASSO dichiarato da SiDLY per quell'istante (FC e SpO2): scelta prudente. I passi non sono filtrati.
 * Con soglia > 0 una misura SENZA indice (non ancora aggiornata o non fornita da SiDLY) NON viene contata: non si assume che sia affidabile.
 * Le misure di un assistito comprendono anche quelle dei suoi braccialetti precedenti (cambio di IMEI).
 */
export async function reportMedie(db: any, o: { giorni: number; assistitoId?: number; nowSec?: number; affidMin?: number }) {
  const nowSec = o.nowSec ?? Math.floor(Date.now() / 1000)
  // giorni = 0 (o non indicato) = TUTTO lo storico presente nel DB; altrimenti ultimi N giorni (1-3650).
  const tutto = !(Number(o.giorni) >= 1)
  const giorni = tutto ? 0 : Math.min(Math.round(Number(o.giorni)), 3650)
  const dal = tutto ? 0 : nowSec - giorni * 86400
  const affidMin = Math.max(0, Math.min(3, Math.round(Number(o.affidMin ?? 0)) || 0))
  const lista = await assistitiAttivi(db, o.assistitoId)
  const prec = await imeiPrecedenti(db, o.assistitoId)
  const colAffid = Number((await safeFirst(db, `SELECT COUNT(*) AS n FROM pragma_table_info('sidly_misure') WHERE name = 'affid'`))?.n) >= 1
  const filtra = affidMin > 0
  // Soglia > 0 ma colonna non ancora presente (nessuna misura ha un indice): nessuna misura soddisfa il filtro.
  const cond = filtra ? (colAffid ? ' AND affid >= ?' : ' AND 0') : ''
  const aggr = METRICHE.map(([c]) => `AVG(${c}) AS ${c}_a, MIN(${c}) AS ${c}_mn, MAX(${c}) AS ${c}_mx`).join(', ')
  const outer = METRICHE.map(([c]) => `COUNT(${c}_a) AS ${c}_n, AVG(${c}_a) AS ${c}_m, AVG(${c}_a*${c}_a) AS ${c}_q, MIN(${c}_mn) AS ${c}_min, MAX(${c}_mx) AS ${c}_max`).join(', ')
  // I punti entro BUCKET_S (punti dello stesso istante) contano una volta sola.
  const sqlM = `SELECT COUNT(*) AS punti, ${outer} FROM (SELECT ts/${BUCKET_S} AS b, ${aggr} FROM sidly_misure WHERE imei IN (@IMEI@) AND ts >= ? AND ts < ? AND ${VITALE_SQL}@COND@ GROUP BY b)`
  const passi = PASSI_MODO === 'max' ? 'MAX(steps)' : 'SUM(s)'
  const sqlS = `SELECT d, COUNT(*) AS n, SUM(v) AS nv, ${passi} AS s FROM (SELECT (ts+${OFFSET_GIORNO_S})/86400 AS d, ts/${BUCKET_S} AS b, MAX(steps) AS s, MAX(CASE WHEN ${VITALE_SQL} THEN 1 ELSE 0 END) AS v FROM sidly_misure WHERE imei IN (@IMEI@) AND ts >= ? AND ts < ? GROUP BY d, b) GROUP BY d`
  const righe: RigaReport[] = []
  let tabelle = true
  for (let i = 0; i < lista.length; i += 20) {
    const part = lista.slice(i, i + 20)
    let rs: any[] = []
    const conImei = part.map(a => tuttiImei(a.imei, prec, a.assistito_id))
    const sql = (t: string, n: number) => t.replace('@IMEI@', Array(n).fill('?').join(',')).replace('@COND@', cond)
    const par = (ims: string[]) => [...ims, dal, nowSec, ...(filtra && colAffid ? [affidMin] : [])]
    // I passi (contatore, non una misura di segnale) non dipendono dall'affidabilita': stessi parametri senza soglia.
    const parS = (ims: string[]) => [...ims, dal, nowSec]
    // Per assistito: misure del periodo, quante hanno almeno la soglia e quante non hanno alcun indice (per spiegare cosa scarta il filtro)
    const sqlN = (n: number) => `SELECT COUNT(*) AS n, MIN(ts) AS t0, MAX(ts) AS t1${colAffid ? ', COALESCE(SUM(affid >= ?),0) AS ok, COALESCE(SUM(affid IS NULL),0) AS senza' : ''} FROM sidly_misure WHERE imei IN (${Array(n).fill('?').join(',')}) AND ts >= ? AND ts < ? AND ${VITALE_SQL}`
    try { rs = await db.batch(part.flatMap((a, j) => [db.prepare(sql(sqlM, conImei[j].length)).bind(...par(conImei[j])), db.prepare(sql(sqlS, conImei[j].length)).bind(...parS(conImei[j])), db.prepare(sqlN(conImei[j].length)).bind(...(colAffid ? [affidMin] : []), ...conImei[j], dal, nowSec)])) } catch { tabelle = false; break }
    part.forEach((a, j) => {
      const m = (rs[j * 3]?.results || [])[0] || {}
      const gg: any[] = rs[j * 3 + 1]?.results || []
      const cnt = (rs[j * 3 + 2]?.results || [])[0] || {}
      const nPeriodo = Number(cnt.n) || 0
      const nOk = filtra ? (colAffid ? Number(cnt.ok) || 0 : 0) : nPeriodo
      const nSenza = colAffid ? Number(cnt.senza) || 0 : nPeriodo
      const metriche: Record<string, StatMetrica> = {}
      for (const [c] of METRICHE) {
        const n = Number(m[`${c}_n`] || 0)
        const media = n ? Number(m[`${c}_m`]) : null
        const sd = n && media !== null ? Math.sqrt(Math.max(0, Number(m[`${c}_q`]) - media * media)) : null
        metriche[c] = { n, media, min: n ? Number(m[`${c}_min`]) : null, max: n ? Number(m[`${c}_max`]) : null, sd }
      }
      const conPassi = gg.filter(x => Number(x.s) > 0)
      righe.push({ assistito_id: a.assistito_id, imei: a.imei, nome: a.nome, giorni_con_dati: gg.filter(x => Number(x.nv) > 0 || Number(x.s) > 0).length, punti: Number(m.punti || 0), imei_considerati: conImei[j].length, misure_periodo: nPeriodo, misure_incluse: nOk, misure_senza_affid: nSenza, misure_dal: nPeriodo && cnt.t0 ? fmtSidlyData(Number(cnt.t0)) + ' UTC' : undefined, misure_al: nPeriodo && cnt.t1 ? fmtSidlyData(Number(cnt.t1)) + ' UTC' : undefined,
        passi_medi_giorno: conPassi.length ? conPassi.reduce((t, x) => t + Number(x.s), 0) / conPassi.length : null, metriche })
    })
  }
  // Coorte: ogni assistito pesa uno (media delle medie), per non far dominare chi ha piu' misure.
  const coorte: Record<string, StatMetrica & { assistiti: number }> = {}
  for (const [c] of METRICHE) {
    const v = righe.map(r => r.metriche[c]).filter(x => x.n > 0 && x.media !== null)
    const medie = v.map(x => x.media as number)
    const mm = medie.length ? medie.reduce((t, x) => t + x, 0) / medie.length : null
    const sd = mm !== null && medie.length > 1 ? Math.sqrt(medie.reduce((t, x) => t + (x - mm) ** 2, 0) / (medie.length - 1)) : null
    coorte[c] = { assistiti: v.length, n: v.reduce((t, x) => t + x.n, 0), media: mm, min: v.length ? Math.min(...v.map(x => x.min as number)) : null, max: v.length ? Math.max(...v.map(x => x.max as number)) : null, sd }
  }
  const pm = righe.map(r => r.passi_medi_giorno).filter((x): x is number => x !== null)
  return {
    tabelle_presenti: tabelle, affid_min: affidMin, affid_colonna: colAffid, periodo: { giorni, tutto, dal: tutto ? null : fmtSidlyData(dal) + ' UTC', al: fmtSidlyData(nowSec) + ' UTC' },
    etichette: Object.fromEntries(METRICHE.map(([c, e]) => [c, e])), assistiti: righe,
    coorte: { assistiti_con_dati: righe.filter(r => r.punti > 0).length, assistiti_totali: righe.length, metriche: coorte, passi_medi_giorno: pm.length ? pm.reduce((t, x) => t + x, 0) / pm.length : null, passi_assistiti: pm.length },
    passi_modo: PASSI_MODO,
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Dataset delle sole misure (CSV) per le analisi statistiche
// ─────────────────────────────────────────────────────────────────────────────
export const DATASET_COLONNE = ['assistito_id', 'imei', 'ts_utc', 'ts', 'hr', 'hr_q', 'spo2', 'spo2_q', 'affid', 'temp', 'steps', 'steps_tot', 'pressure', 'sdnn', 'rmssd', 'resp', 'hr_rest', 'wear', 'fonte'] as const

export interface DatasetOpzioni { da?: string; a?: string; assistitoId?: number; dopo?: string; limite?: number }
/**
 * Una pagina del dataset: una riga per (imei, istante), ordinata per imei e ts, con l'id dell'assistito ma SENZA nome o dati anagrafici.
 * L'intestazione c'e' solo nella prima pagina; `prossimo` e' il cursore "imei:ts" per la pagina successiva (null = finito).
 */
export async function datasetMisure(db: any, o: DatasetOpzioni): Promise<{ ok: true; csv: string; righe: number; prossimo: string | null } | { ok: false; status: number; errore: string }> {
  const limite = Math.max(1, Math.min(Math.round(o.limite ?? 20000), 50000))
  const da = o.da ? dataToSec(o.da) : 0
  const a = o.a ? dataToSec(o.a) : null
  if (da === null || (o.a && a === null)) return { ok: false, status: 400, errore: 'Date non valide (formato AAAA-MM-GG)' }
  const fine = a === null ? 4102444800 : a + 86400
  const tab = await safeFirst(db, `SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table' AND name='sidly_misure'`)
  if (!tab || Number(tab.n) < 1) return { ok: false, status: 404, errore: 'Nessuna misura: le tabelle non sono ancora state create (caricare prima lo storico da SiDLY)' }
  const where = ['m.ts >= ?', 'm.ts < ?']
  const par: any[] = [da, fine]
  if (o.assistitoId !== undefined) {
    const x = await safeFirst(db, 'SELECT imei FROM assistiti WHERE id = ?', o.assistitoId)
    const imei = digits(x?.imei)
    if (!IMEI_RE.test(imei)) return { ok: false, status: 404, errore: 'Assistito non trovato o senza IMEI' }
    const ims = tuttiImei(imei, await imeiPrecedenti(db, o.assistitoId), o.assistitoId)
    where.push(`m.imei IN (${ims.map(() => '?').join(',')})`); par.push(...ims)
  }
  if (o.dopo) {
    const m = /^(\d{14,17}):(\d{1,12})$/.exec(o.dopo)
    if (!m) return { ok: false, status: 400, errore: 'Cursore non valido' }
    where.push('(m.imei > ? OR (m.imei = ? AND m.ts > ?))'); par.push(m[1], m[1], Number(m[2]))
  }
  let rows: any[]
  try {
    const haPrec = Number((await safeFirst(db, `SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table' AND name='sidly_imei'`))?.n) >= 1
    const r = await db.prepare(`SELECT ${haPrec ? 'COALESCE(a.id, p.assistito_id)' : 'a.id'} AS assistito_id, m.imei, m.ts, m.hr, m.hr_q, m.spo2, m.spo2_q, m.affid, m.temp, m.steps, m.steps_tot, m.pressure, m.sdnn, m.rmssd, m.resp, m.hr_rest, m.wear, m.fonte
      FROM sidly_misure m LEFT JOIN assistiti a ON a.imei = m.imei${haPrec ? ' LEFT JOIN sidly_imei p ON p.imei = m.imei' : ''} WHERE ${where.join(' AND ')} ORDER BY m.imei, m.ts LIMIT ?`).bind(...par, limite + 1).all()
    rows = r?.results || []
  } catch { return { ok: false, status: 500, errore: 'Lettura del dataset non riuscita' } }
  const pagina = rows.slice(0, limite)
  const v = (x: any) => (x === null || x === undefined ? '' : String(x))
  const righe = pagina.map(r => [v(r.assistito_id), v(r.imei), new Date(Number(r.ts) * 1000).toISOString(), v(r.ts), v(r.hr), v(r.hr_q), v(r.spo2), v(r.spo2_q), v(r.affid), v(r.temp), v(r.steps), v(r.steps_tot), v(r.pressure), v(r.sdnn), v(r.rmssd), v(r.resp), v(r.hr_rest), v(r.wear), v(r.fonte)].join(','))
  const csv = (o.dopo ? '' : DATASET_COLONNE.join(',') + '\n') + righe.join('\n') + (righe.length ? '\n' : '')
  const ultimo = pagina[pagina.length - 1]
  return { ok: true, csv, righe: pagina.length, prossimo: rows.length > limite && ultimo ? `${ultimo.imei}:${ultimo.ts}` : null }
}
