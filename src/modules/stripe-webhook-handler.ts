/**
 * STRIPE-WEBHOOK-HANDLER.TS
 * eCura V12.0 - Gestione Webhook Stripe per Pagamenti
 * 
 * WORKFLOW PASSO 4:
 * 1. Webhook Stripe: payment_intent.succeeded
 * 2. Aggiorna stato proforma e lead
 * 3. Invia email configurazione per raccolta dati
 * 4. Avvia processo attivazione servizio
 */

import { StripeService } from './stripe-service'

/*
 * REGOLA (decisione del titolare, Fase 2-bis): per i pagamenti con CARTA il webhook e' l'UNICA fonte di verita'.
 *  - proforma PAID, lead PAYMENT_COMPLETED, email di configurazione e copia al commercialista partono SOLO da qui;
 *  - una sola volta per proforma (marcatore proforma.config_email_sent_at, preso in modo atomico: le consegne ripetute
 *    di Stripe non rimandano nulla);
 *  - POST /api/payments, per la carta, registra solo la riga in `payments` e non manda email (vedi pagamento-carta.ts);
 *  - le RATE (metadata numero_rata) restano a /api/payments: il webhook non le chiude come saldo.
 *
 * PROMEMORIA DocuSign: se un giorno DocuSign verra' attivato, i clienti che pagano con BONIFICO non devono ricevere
 * link Stripe automatici (vedi docusign-webhook-handler.ts).
 */

export interface StripeWebhookEvent {
  id: string
  type: string
  data: {
    object: any
  }
  created: number
}

/**
 * Stripe Webhook Handler - Gestisce eventi pagamento
 */
export class StripeWebhookHandler {
  
  /**
   * Processa webhook Stripe
   */
  static async processWebhook(
    event: StripeWebhookEvent,
    db: any,
    env?: any
  ): Promise<{ success: boolean; message: string; error?: string }> {
    
    console.log(`🔔 [STRIPE-WEBHOOK] Ricevuto evento: ${event.type}`)
    
    try {
      switch (event.type) {
        case 'payment_intent.succeeded':
          return await this.handlePaymentSuccess(event.data.object, db, env)
        
        case 'payment_intent.payment_failed':
          return await this.handlePaymentFailed(event.data.object, db)
        
        case 'payment_intent.canceled':
          return await this.handlePaymentCanceled(event.data.object, db)

        // Rimborso (anche parziale) da Dashboard Stripe o dal CRM: stessa logica D1 della rotta di rimborso,
        // nessuna email di configurazione, nessun email_logs (vedi stripe-refund.ts)
        case 'charge.refunded': {
          const { gestisciChargeRefunded } = await import('./stripe-refund')
          return await gestisciChargeRefunded(event.data.object, db, env)
        }
        
        default:
          console.log(`⚠️ [STRIPE-WEBHOOK] Evento non gestito: ${event.type}`)
          return {
            success: true,
            message: `Evento ${event.type} ricevuto ma non gestito`
          }
      }
    } catch (error) {
      console.error('❌ [STRIPE-WEBHOOK] Errore processamento:', error)
      return {
        success: false,
        message: 'Errore processamento webhook',
        error: String(error)
      }
    }
  }
  
  /**
   * Gestisce pagamento completato con successo
   * 
   * WORKFLOW PASSO 4:
   * 1. Aggiorna stato proforma → 'paid'
   * 2. Aggiorna stato lead → 'PAYMENT_COMPLETED'
   * 3. Invia email configurazione per raccolta dati
   * 4. [TODO] Genera DDT
   * 5. [TODO] Avvia attivazione servizio
   */
  private static async handlePaymentSuccess(
    paymentIntent: any,
    db: any,
    env?: any
  ): Promise<{ success: boolean; message: string; error?: string }> {
    
    const paymentIntentId = paymentIntent.id
    const amountPaid = paymentIntent.amount / 100 // Converti centesimi → euro
    
    console.log(`✅ [STRIPE-WEBHOOK] Pagamento completato: ${paymentIntentId} - €${amountPaid}`)
    
    try {
      // 1. Recupera metadata proforma
      const metadata = paymentIntent.metadata || {}
      const proformaNumber = metadata.proforma_number
      const contractCode = metadata.contract_code
      
      if (!proformaNumber) {
        throw new Error('Metadata proforma_number mancante nel payment_intent')
      }
      
      console.log(`📄 [STRIPE-WEBHOOK] Proforma: ${proformaNumber} | Contratto: ${contractCode}`)

      // Pagamento di una RATA: non e' il saldo. Lo gestisce /api/payments (rate_pagamento); qui non si chiude nulla.
      if (metadata.numero_rata) {
        console.log(`ℹ️ [STRIPE-WEBHOOK] Rata ${metadata.numero_rata} di ${proformaNumber}: gestita da /api/payments, il webhook non chiude la proforma`)
        return { success: true, message: `Rata ${metadata.numero_rata} di ${proformaNumber}: gestita da /api/payments` }
      }
      
      // 2. Aggiorna stato proforma
      // Tabella reale in produzione: `proforma` (singolare). `proformas` (migration 0003) non esiste in D1.
      await db.prepare(`
        UPDATE proforma 
        SET status = 'PAID', 
            paid_at = datetime('now'),
            payment_intent_id = ?,
            updated_at = datetime('now')
        WHERE numero_proforma = ?
      `).bind(paymentIntentId, proformaNumber).run()
      
      console.log(`✅ [STRIPE-WEBHOOK] Proforma ${proformaNumber} aggiornata: PAID`)
      
      // 3. Recupera il lead: prima dalla proforma appena aggiornata (leadId), poi dal contratto.
      // Cosi' un contract_code vuoto o non trovato non blocca il pagamento gia' avvenuto.
      // Niente `l.*` nel JOIN: `leads` ha 100 colonne e D1 ne ammette al massimo 100 per risultato («too many columns»).
      let leadRef: any = null
      const rigaProforma = await db.prepare('SELECT leadId FROM proforma WHERE numero_proforma = ? LIMIT 1').bind(proformaNumber).first() as any
      if (rigaProforma?.leadId) leadRef = { id: rigaProforma.leadId, codice_contratto: contractCode || null }
      if (!leadRef && contractCode) {
        leadRef = await db.prepare(`
          SELECT l.id, c.codice_contratto
          FROM leads l
          INNER JOIN contracts c ON c.leadId = l.id
          WHERE c.codice_contratto = ?
        `).bind(contractCode).first() as any
      }
      const leadRow = leadRef ? await db.prepare('SELECT * FROM leads WHERE id = ? LIMIT 1').bind(leadRef.id).first() as any : null
      const lead = leadRow ? { ...leadRow, codice_contratto: leadRef.codice_contratto } : null
      
      if (!lead) {
        throw new Error(`Lead non trovato per proforma ${proformaNumber} / contratto ${contractCode}`)
      }
      
      // 4. Aggiorna stato lead
      await db.prepare(`
        UPDATE leads 
        SET status = 'PAYMENT_COMPLETED',
            updated_at = datetime('now')
        WHERE id = ?
      `).bind(lead.id).run()
      
      console.log(`✅ [STRIPE-WEBHOOK] Lead ${lead.id} aggiornato: PAYMENT_COMPLETED`)
      
      // 5. Notifiche post-pagamento: UNA SOLA VOLTA per proforma.
      // Il marcatore si prende con un UPDATE condizionato (atomico): se Stripe riconsegna lo stesso evento,
      // o ne arriva un altro per la stessa proforma, il secondo giro non trova la riga libera e non invia nulla.
      const primoGiro = await this.prendiMarcatoreNotifiche(db, proformaNumber)
      let emailInviata = false
      if (!primoGiro) {
        console.log(`ℹ️ [STRIPE-WEBHOOK] Notifiche gia' inviate per ${proformaNumber}: nessun invio ripetuto`)
      } else {
        // 5.1 Email configurazione per raccolta dati (stessa funzione e stesso template del workflow, link con token reale)
        const emailResult = await this.sendConfigurationEmail(lead, db, env)
        emailInviata = emailResult.success
        if (!emailResult.success) {
          console.error('❌ [STRIPE-WEBHOOK] Errore invio email configurazione:', emailResult.error)
          // L'invio non e' riuscito: si libera il marcatore, cosi' una nuova consegna dell'evento puo' riprovare.
          await this.rilasciaMarcatoreNotifiche(db, proformaNumber)
        } else {
          // 5.2 Invia proforma al commercialista (se configurato)
          const commercialistaResult = await this.sendProformaToAccountant(proformaNumber, lead, db)
          if (commercialistaResult.sent) {
            console.log(`✅ [STRIPE-WEBHOOK] Proforma inviata al commercialista: ${commercialistaResult.email}`)
          }
        }
      }
      
      // 6. TODO: Genera DDT automatico
      console.log('🚚 [TODO] Generare DDT automatico')
      
      // 7. TODO: Avvia processo attivazione servizio
      console.log('🚀 [TODO] Avviare processo attivazione servizio')
      
      return {
        success: true,
        message: primoGiro
          ? `Pagamento completato per proforma ${proformaNumber}. Email configurazione ${emailInviata ? 'inviata' : 'NON inviata (errore, vedi log)'}.`
          : `Pagamento completato per proforma ${proformaNumber}. Email configurazione gia' inviata in precedenza.`
      }
      
    } catch (error) {
      console.error('❌ [STRIPE-WEBHOOK] Errore handlePaymentSuccess:', error)
      return {
        success: false,
        message: 'Errore gestione pagamento completato',
        error: String(error)
      }
    }
  }
  
  /**
   * Invio email di configurazione. Sostituibile nei test (nessuna rete); in produzione usa la STESSA funzione e lo stesso
   * template del workflow (WorkflowEmailManager.inviaEmailConfigurazionePostPagamento: token reale in lead_completion_tokens,
   * link /form-configurazione). Il vecchio codice puntava a un link inesistente (forms.ecura.it) e leggeva un `env` mai definito.
   */
  static emailConfigSender: ((lead: any, env: any, db: any) => Promise<{ success: boolean; error?: string }>) | null = null

  private static async sendConfigurationEmail(
    lead: any,
    db: any,
    env?: any
  ): Promise<{ success: boolean; error?: string }> {
    try {
      console.log(`📧 [STRIPE-WEBHOOK] Invio email configurazione a: ${lead.email}`)
      let sender = this.emailConfigSender
      if (!sender) {
        const { inviaEmailConfigurazionePostPagamento } = await import('./workflow-email-manager')
        sender = async (l, e, d) => {
          const r: any = await inviaEmailConfigurazionePostPagamento(
            {
              id: l.id,
              nomeRichiedente: l.nomeRichiedente,
              cognomeRichiedente: l.cognomeRichiedente,
              email: l.email,
              telefono: l.telefono,
              nomeAssistito: l.nomeAssistito,
              cognomeAssistito: l.cognomeAssistito,
              codiceCliente: l.codiceCliente || `CLI-${Date.now()}`,
              servizio: l.servizio || 'eCura PRO',
              piano: l.tipoServizio || 'BASE'
            },
            e,
            d
          )
          return { success: r?.success === true, error: r?.success ? undefined : (r?.errors || []).join('; ') || 'invio non riuscito' }
        }
      }
      const esito = await sender(lead, env, db)
      if (esito.success) console.log(`✅ [STRIPE-WEBHOOK] Email configurazione inviata a ${lead.email}`)
      else console.error(`❌ [STRIPE-WEBHOOK] Errore invio email: ${esito.error}`)
      return esito
    } catch (error) {
      console.error('❌ [STRIPE-WEBHOOK] Errore sendConfigurationEmail:', error)
      return { success: false, error: String(error) }
    }
  }

  /** Prende il marcatore "notifiche inviate" in modo atomico. true = sono io a dover inviare; false = gia' inviate. */
  private static async prendiMarcatoreNotifiche(db: any, proformaNumber: string): Promise<boolean> {
    const r = await db.prepare(`
      UPDATE proforma
      SET config_email_sent_at = datetime('now')
      WHERE numero_proforma = ? AND config_email_sent_at IS NULL
    `).bind(proformaNumber).run()
    return Number(r?.meta?.changes ?? 0) > 0
  }

  /** Libera il marcatore dopo un invio fallito, cosi' una nuova consegna dell'evento puo' riprovare. */
  private static async rilasciaMarcatoreNotifiche(db: any, proformaNumber: string): Promise<void> {
    try {
      await db.prepare('UPDATE proforma SET config_email_sent_at = NULL WHERE numero_proforma = ?').bind(proformaNumber).run()
    } catch (e) {
      console.warn('⚠️ [STRIPE-WEBHOOK] Marcatore notifiche non rilasciato:', String(e))
    }
  }

  /**
   * Gestisce pagamento fallito
   */
  private static async handlePaymentFailed(
    paymentIntent: any,
    db: any
  ): Promise<{ success: boolean; message: string }> {
    
    const paymentIntentId = paymentIntent.id
    const metadata = paymentIntent.metadata || {}
    const proformaNumber = metadata.proforma_number
    
    console.log(`❌ [STRIPE-WEBHOOK] Pagamento fallito: ${paymentIntentId}`)
    
    if (!proformaNumber) {
      return { success: true, message: 'Proforma non specificata' }
    }
    
    // Aggiorna stato proforma
    await db.prepare(`
      UPDATE proforma 
      SET status = 'FAILED',
          updated_at = datetime('now')
      WHERE numero_proforma = ?
    `).bind(proformaNumber).run()
    
    console.log(`⚠️ [STRIPE-WEBHOOK] Proforma ${proformaNumber} marcata come failed`)
    
    // TODO: Inviare email notifica pagamento fallito
    
    return {
      success: true,
      message: `Pagamento fallito per proforma ${proformaNumber}`
    }
  }
  
  /**
   * Gestisce pagamento cancellato
   */
  private static async handlePaymentCanceled(
    paymentIntent: any,
    db: any
  ): Promise<{ success: boolean; message: string }> {
    
    const paymentIntentId = paymentIntent.id
    const metadata = paymentIntent.metadata || {}
    const proformaNumber = metadata.proforma_number
    
    console.log(`⚠️ [STRIPE-WEBHOOK] Pagamento cancellato: ${paymentIntentId}`)
    
    if (!proformaNumber) {
      return { success: true, message: 'Proforma non specificata' }
    }
    
    // Aggiorna stato proforma
    await db.prepare(`
      UPDATE proforma 
      SET status = 'CANCELED',
          updated_at = datetime('now')
      WHERE numero_proforma = ?
    `).bind(proformaNumber).run()
    
    console.log(`⚠️ [STRIPE-WEBHOOK] Proforma ${proformaNumber} marcata come canceled`)
    
    return {
      success: true,
      message: `Pagamento cancellato per proforma ${proformaNumber}`
    }
  }
  
  /**
   * Invia copia proforma al commercialista (dopo pagamento completato)
   */
  private static async sendProformaToAccountant(
    proformaNumber: string,
    lead: any,
    db: any
  ): Promise<{ sent: boolean; email?: string; error?: string }> {
    
    try {
      // 1. Recupera email commercialista dalle impostazioni
      const setting = await db.prepare(`
        SELECT value FROM system_settings WHERE key = 'email_commercialista'
      `).first()
      
      const emailCommercialista = setting?.value?.trim()
      
      // Se non configurato, salta l'invio
      if (!emailCommercialista || emailCommercialista === '') {
        console.log('ℹ️  [STRIPE-WEBHOOK] Email commercialista non configurata - invio saltato')
        return { sent: false }
      }
      
      console.log(`📧 [STRIPE-WEBHOOK] Invio proforma al commercialista: ${emailCommercialista}`)
      
      // 2. Recupera dati proforma
      const proforma = await db.prepare(`
        SELECT * FROM proforma WHERE numero_proforma = ?
      `).bind(proformaNumber).first()
      
      if (!proforma) {
        throw new Error(`Proforma ${proformaNumber} non trovata`)
      }
      
      // 3. Prepara email
      const emailHtml = `
        <!DOCTYPE html>
        <html lang="it">
        <head>
          <meta charset="UTF-8">
          <title>Copia Proforma per Fatturazione</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #1e40af;">Richiesta Emissione Fattura</h2>
            
            <p>Gentile Commercialista,</p>
            
            <p>Si prega di emettere la <strong>fattura definitiva</strong> per il seguente ordine:</p>
            
            <div style="background: #f8f9fa; padding: 15px; border-left: 4px solid #1e40af; margin: 20px 0;">
              <p><strong>Numero Proforma:</strong> ${proformaNumber}</p>
              <p><strong>Cliente:</strong> ${lead.nomeRichiedente} ${lead.cognomeRichiedente}</p>
              <p><strong>Email Cliente:</strong> ${lead.email}</p>
              <p><strong>Servizio:</strong> ${proforma.tipo_servizio}</p>
              <p><strong>Importo:</strong> €${proforma.prezzo_totale?.toFixed(2).replace('.', ',')}</p>
              <p><strong>Data Pagamento:</strong> ${new Date().toLocaleDateString('it-IT')}</p>
            </div>
            
            <p>Il pagamento è stato completato con successo tramite Stripe.</p>
            
            <p><strong>Link Proforma:</strong><br/>
               <a href="https://telemedcare-v12.pages.dev/proforma-view?id=${proforma.id}" style="color: #1e40af;">
               Visualizza Proforma Completa
               </a>
            </p>
            
            <p style="margin-top: 30px; font-size: 12px; color: #666;">
              Questo messaggio è stato generato automaticamente dal sistema TeleMedCare.
            </p>
          </div>
        </body>
        </html>
      `
      
      // 4. Invia email (importa EmailService dinamicamente per evitare circular dependency)
      const { EmailService } = await import('./email-service')
      
      await EmailService.sendEmail({
        to: emailCommercialista,
        from: 'info@ecura.it',
        fromName: 'Medica GB S.r.l.',
        subject: `Richiesta Fattura - Proforma ${proformaNumber}`,
        html: emailHtml,
        text: `Richiesta emissione fattura per proforma ${proformaNumber}. Cliente: ${lead.nomeRichiedente} ${lead.cognomeRichiedente}. Importo: €${proforma.prezzo_totale?.toFixed(2)}`
      })
      
      console.log(`✅ [STRIPE-WEBHOOK] Email inviata al commercialista: ${emailCommercialista}`)
      
      return { sent: true, email: emailCommercialista }
      
    } catch (error) {
      console.error('❌ [STRIPE-WEBHOOK] Errore invio email commercialista:', error)
      return { sent: false, error: String(error) }
    }
  }
}

export default StripeWebhookHandler
