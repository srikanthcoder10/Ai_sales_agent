require('dotenv').config();
const axios = require('axios');

const OMNIDIM_API_KEY = process.env.OMNIDIMENSION_API_KEY;
const AGENT_ID = 243840; // your ElevateBox agent

async function dispatchCall(toNumber, callContext = {}) {
  try {
    const response = await axios.post(
      'https://backend.omnidim.io/api/v1/calls/dispatch',
      {
        agent_id: AGENT_ID,
        to_number: toNumber,
        call_context: callContext
      },
      {
        headers: {
          Authorization: `Bearer ${OMNIDIM_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );
    return response.data;
  } catch (err) {
    console.error('Call dispatch failed:', err.response?.data || err.message);
    throw err;
  }
}

module.exports = { dispatchCall };