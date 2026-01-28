# SMS <-> Discord Bridge

This is a starter project to bridge SMS messages (via Twilio) to a Discord channel and vice versa.

Features
- Receive SMS from Twilio webhook and post into a Discord channel.
- Watch a Discord channel and send messages as SMS to a configured phone number.

Quick setup
1. Register a Twilio account and get Account SID, Auth Token and a Twilio phone number.
2. Create a Discord bot, invite it to your server, enable required intents (Message Content intent for reading messages), and get the bot token and target channel ID.
3. Copy `.env.example` to `.env` and fill in values.

Local testing (Windows PowerShell)
- Install dependencies:

```powershell
npm install
```

- Start server in dev mode:

```powershell
npm run dev
```

- Expose local server to the internet (for Twilio webhooks) using ngrok:

```powershell
ngrok http 3000
```

- In Twilio console, configure your phone number's Messaging webhook to point to:

```
https://<your-ngrok-host>/twilio/sms
```

Notes
- Discord Message Content intent is privileged; enable in the Discord Developer Portal for your bot if you want to read message content.
- This project is intentionally minimal. Consider adding message persistence, media handling, and robust mapping between SMS threads and Discord threads.

Environment variables
See `.env.example` for required variables.

License: MIT
