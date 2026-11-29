/**
 * PAGAMENTO-CARTA.TS - regola unica "chi comanda dopo un pagamento con carta".
 *
 * Decisione del titolare (Fase 2-bis): il WEBHOOK Stripe comanda.
 *  - l'email di configurazione parte SOLO dal webhook (stripe-webhook-handler.ts), una volta per proforma;
 *  - POST /api/payments (chiamato dalla pagina pagamento.html dopo confirmCardPayment) per la carta a saldo unico
 *    non manda mai l'email di configurazione;
 *  - se il webhook ha gia' chiuso la pratica, /api/payments registra al massimo la riga in `payments`
 *    e NON tocca stato di proforma e lead (nessun conflitto PAYMENT_COMPLETED / CONVERTED / PAYMENT_RECEIVED);
 *  - le RATE e i bonifici manuali restano al percorso di sempre (orchestrator).
 *
 * PROMEMORIA DocuSign: se un giorno DocuSign verra' attivato, i clienti che pagano con BONIFICO non devono
 * ricevere link Stripe automatici.
 */

export type PercorsoPagamento =
  | 'altro'                       // bonifico manuale, rate: percorso invariato (orchestrator)
  | 'carta_gia_registrata'        // stessa transazione Stripe gia' presente in `payments`: nessuna azione (idempotente)
  | 'carta_webhook_gia_elaborato' // il webhook ha gia' chiuso la pratica: solo riga `payments`, nessuno stato, nessuna email
  | 'carta_attesa_webhook'        // il webhook non e' ancora arrivato: stati come prima, MA senza email di configurazione

/** Pagamento con carta a saldo unico (esclude le rate: quelle le gestisce l'orchestrator). */
export function isCartaSaldoUnico(body: { metodoPagamento?: string; stripePaymentIntentId?: string; numeroRata?: any }): boolean {
  const metodo = String(body?.metodoPagamento || '').toLowerCase()
  const carta = metodo.includes('stripe') || metodo.includes('card') || metodo.includes('carta')
  return carta && !!body?.stripePaymentIntentId && !body?.numeroRata
}

/**
 * Il webhook ha gia' elaborato questa proforma? Due tracce, entrambe lasciate dal webhook:
 *  1. stripe_webhook_events: evento payment_intent.succeeded con esito ok il cui messaggio cita il numero proforma;
 *  2. proforma gia' PAID con payment_intent_id valorizzato (scritto solo dal webhook).
 * Nessun errore di lettura blocca il pagamento: se non si riesce a dire, si risponde "no" e vale il percorso senza email.
 */
export async function webhookGiaElaborato(db: any, proforma: any): Promise<boolean> {
  const numero = String(proforma?.numero_proforma || '')
  if (String(proforma?.status || '').toUpperCase() === 'PAID' && proforma?.payment_intent_id) return true
  if (!numero) return false
  try {
    const riga = await db.prepare(
      `SELECT 1 AS trovato FROM stripe_webhook_events
        WHERE event_type = 'payment_intent.succeeded' AND esito = 'ok' AND http_status = 200
          AND message LIKE ? LIMIT 1`
    ).bind(`%proforma ${numero}%`).first()
    return !!riga
  } catch {
    return false
  }
}

export async function decidiPercorsoPagamento(
  db: any,
  proforma: any,
  body: { metodoPagamento?: string; stripePaymentIntentId?: string; numeroRata?: any }
): Promise<PercorsoPagamento> {
  if (!isCartaSaldoUnico(body)) return 'altro'
  try {
    const gia = await db.prepare('SELECT 1 AS trovato FROM payments WHERE stripe_payment_intent_id = ? LIMIT 1')
      .bind(body.stripePaymentIntentId).first()
    if (gia) return 'carta_gia_registrata'
  } catch { /* tabella non leggibile: si procede, l'insert segnalera' l'errore vero */ }
  return (await webhookGiaElaborato(db, proforma)) ? 'carta_webhook_gia_elaborato' : 'carta_attesa_webhook'
}
