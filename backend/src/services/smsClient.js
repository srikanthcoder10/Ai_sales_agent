require('dotenv').config();
const twilio = require('twilio');

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

async function sendSMS(toNumber, messageBody) {
  try {
    const message = await client.messages.create({
      from: process.env.TWILIO_SMS_FROM,
      to: toNumber,
      body: messageBody
    });
    console.log('SMS sent, SID:', message.sid);
    return message;
  } catch (err) {
    console.error('SMS send failed:', err.message);
    throw err;
  }
}

module.exports = { sendSMS };