require('dotenv').config();
const twilio = require('twilio');

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

async function sendWhatsAppMessage(toNumber) {
  try {
    const message = await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_FROM,
      to: toNumber.startsWith('whatsapp:') ? toNumber : `whatsapp:${toNumber}`,
      contentSid: process.env.TWILIO_CONTENT_SID
    });
    console.log('WhatsApp message sent, SID:', message.sid);
    return message;
  } catch (err) {
    console.error('WhatsApp send failed:', err.message);
    throw err;
  }
}

module.exports = { sendWhatsAppMessage };