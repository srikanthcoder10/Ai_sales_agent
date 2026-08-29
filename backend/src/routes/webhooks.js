const express = require('express');
const router = express.Router();
const supabase = require('../services/supabaseClient');
const { sendWhatsAppMessage } = require('../services/whatsappClient');

// Fired mid-call when the agent detects high intent (Hot lead)
router.post('/mid-call-action', async (req, res) => {
  console.log('MID-CALL ACTION TRIGGERED:', JSON.stringify(req.body, null, 2));

  try {
    const toNumber = req.body.to_number || req.body.phone_number;
    if (toNumber) {
      await sendWhatsAppMessage(toNumber);
      console.log('Mid-call WhatsApp sent to:', toNumber);
    }
    res.status(200).json({ received: true, whatsapp_sent: true });
  } catch (err) {
    console.error('Mid-call WhatsApp failed:', err.message);
    res.status(200).json({ received: true, whatsapp_sent: false, error: err.message });
  }
});

// Fired once when the call ends, with full transcript/summary
router.post('/post-call', async (req, res) => {
  console.log('POST-CALL DATA RECEIVED:', JSON.stringify(req.body, null, 2));

  try {
    const body = req.body;
    const report = body.call_report || {};
    const vars = report.extracted_variables || {};
    const toNumber = body.to_number || body.phone_number;

    const { data, error } = await supabase
      .from('calls')
      .insert([{
        customer_phone: toNumber,
        call_start: body.call_date,
        call_end: body.call_date,
        transcript: report.full_conversation,
        budget: vars.budget,
        product_count: vars.product_type,
        timeline: vars.timeline,
        features: vars.required_features,
        lead_status: vars.lead_qualification,
        classification_reason: report.summary,
        callback_requested: vars.callback_requested === 'true' || vars.callback_requested === true,
        callback_datetime: null,
        whatsapp_status: 'pending',
        followup_status: 'pending'
      }])
      .select();

    if (error) {
      console.error('DB insert error:', error.message);
    } else {
      console.log('Saved to DB:', data);
    }

    // Send the final follow-up WhatsApp
    if (toNumber) {
      try {
        await sendWhatsAppMessage(toNumber);
        console.log('Post-call WhatsApp sent to:', toNumber);
      } catch (waErr) {
        console.error('Post-call WhatsApp failed:', waErr.message);
      }
    }

    res.status(200).json({ received: true, saved: true });
  } catch (err) {
    console.error('Post-call handler error:', err.message);
    res.status(500).json({ received: true, error: err.message });
  }
});

module.exports = router;