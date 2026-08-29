require('dotenv').config();
const express = require('express');
const cors = require('cors');
const supabase = require('./services/supabaseClient');
const { dispatchCall } = require('./services/omnidimensionClient');
const { sendWhatsAppMessage } = require('./services/whatsappClient');
const webhookRoutes = require('./routes/webhooks');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Test route — confirms server is alive
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'ElevateBox AI Sales Agent backend is running' });
});

// Test route — confirms database connection works
app.get('/test-db', async (req, res) => {
  const { data, error } = await supabase
    .from('calls')
    .insert([{ customer_phone: '8688664337', lead_status: 'TEST' }])
    .select();

  if (error) {
    return res.status(500).json({ success: false, error: error.message });
  }

  res.json({ success: true, inserted: data });
});

// Test route — confirms our backend can trigger a call via OmniDimension
app.post('/trigger-call', async (req, res) => {
  try {
    const result = await dispatchCall('+917569559324'); // your test number
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Test route — confirms our backend can send a WhatsApp message
app.post('/test-whatsapp', async (req, res) => {
  try {
    const result = await sendWhatsAppMessage(
      process.env.YOUR_WHATSAPP_NUMBER,
      '12/1',
      '3pm'
    );
    res.json({ success: true, sid: result.sid });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Webhook routes — OmniDimension calls these during/after the conversation
app.use('/webhooks', webhookRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});