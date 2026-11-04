# AI Sales Agent

An AI voice agent that calls leads, pitches the product, qualifies them, and follows up on WhatsApp.

## How It Works
1. The agent places an outbound call to a lead using OmniDimension voice AI
2. It pitches the product and asks qualifying questions
3. Lead details and call results are saved in Supabase
4. A follow-up message is sent to the lead on WhatsApp and SMS using Twilio

## Tech Stack
- Node.js, Express
- OmniDimension (voice AI calling)
- Supabase (database)
- Twilio (WhatsApp and SMS follow-ups)
- Axios, CORS, dotenv

## Project Structure
backend/
├── src/
│   ├── main.js                  # Express server and routes
│   ├── omnidimensionClient.js   # voice call integration
│   ├── supabaseClient.js        # database connection
│   ├── whatsappClient.js        # WhatsApp follow-ups
│   └── smsClient.js             # SMS messages
├── package.json
└── .env.example

## Setup
1. Clone the repo
   git clone https://github.com/katepallysrikanth/ai-sales-agent.git
2. Go to the backend folder and install packages
   cd ai-sales-agent/backend
   npm install
3. Create a .env file (copy .env.example) and add your keys:
OMNIDIMENSION_API_KEY=your_omnidimension_api_key_here
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_KEY=your_supabase_anon_key_here
TWILIO_ACCOUNT_SID=your_twilio_account_sid_here
TWILIO_AUTH_TOKEN=your_twilio_auth_token_here
4. Start the server
   npm start

## Output
### Server running
<img width="867" height="237" alt="Screenshot 2026-11-04 104133" src="https://github.com/user-attachments/assets/6d72752e-95e2-4884-8be8-905dbbca9668" />


### Lead saved in Supabase
<img width="1367" height="172" alt="image" src="https://github.com/user-attachments/assets/7631d9f9-7fe8-44b8-ae0c-8c46ba2fc8d8" />


### WhatsApp follow-up message
<img width="1080" height="864" alt="image" src="https://github.com/user-attachments/assets/4e25206a-1eb7-43d9-8da8-e37f0372983d" />


## Author
Srikanth Katepally - (https://www.linkedin.com/in/srikanth-katepally)
