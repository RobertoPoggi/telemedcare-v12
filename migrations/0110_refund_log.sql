-- 0110: rimborso carta ("soddisfatto o rimborsato" 30 giorni)
-- DOCUMENTAZIONE / applicazione manuale. Il deploy NON applica le migration D1: in produzione colonne e tabella
-- vengono create a runtime, solo se assenti, da assicuraSchemaRimborso() (src/modules/stripe-refund.ts) e
-- assicuraColonnaPaymentIntent() (src/modules/stripe-webhook-route.ts), alla prima chiamata di rimborso o al primo webhook.

-- Colonne nullable su proforma (aggiunte dal guard con ALTER TABLE ADD COLUMN solo se mancanti):
--   refunded_at            TEXT     data/ora dell'ultimo rimborso
--   refund_reason          TEXT     motivazione dell'ultimo rimborso
--   refund_id              TEXT     id Stripe (re_...) dell'ultimo rimborso
--   refunded_amount_cents  INTEGER  totale rimborsato finora, in centesimi
-- Stati proforma: REFUNDED (rimborso totale) | PARTIALLY_REFUNDED (parziale, ulteriori rimborsi fino a esaurimento).

-- Registro delle operazioni: una riga per refund id Stripe (UNIQUE = guard idempotente CRM <-> webhook).
-- Non e' email_logs: l'email di conferma al cliente usa solo refund_log.email_sent_at.
CREATE TABLE IF NOT EXISTS refund_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  refund_id TEXT NOT NULL UNIQUE,          -- re_... di Stripe
  proforma_id TEXT,
  numero_proforma TEXT,
  lead_id TEXT,
  payment_intent_id TEXT NOT NULL,
  importo_cents INTEGER NOT NULL,
  valuta TEXT DEFAULT 'eur',
  stato_stripe TEXT,
  operatore TEXT,                          -- username della sessione admin, 'admin-api', o 'stripe_dashboard'
  motivazione TEXT,
  origine TEXT NOT NULL,                   -- 'crm' | 'stripe_dashboard'
  stato_proforma TEXT,                     -- REFUNDED | PARTIALLY_REFUNDED dopo questo rimborso
  email_sent_at TEXT,                      -- marcatore atomico: una sola email di conferma per refund id
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_refund_log_pi ON refund_log(payment_intent_id);
