const twilio = require('twilio');
const config = require('./config');
const logger = require('./logger');
const { sendMessageToChannel } = require('./discordClient');

let client = null;

function getTwilioClient() {
  if (!client) {
    if (!config.twilio.accountSid || !config.twilio.authToken) {
      logger.warn('Twilio credentials not set. SMS sending/receiving will not work.');
      return null;
    }
    client = twilio(config.twilio.accountSid, config.twilio.authToken);
  }
  return client;
}

async function sendSms(to, body) {
  const tw = getTwilioClient();
  if (!tw) return null;
  try {
    const msg = await tw.messages.create({
      body,
      from: config.twilio.phoneNumber,
      to
    });
    logger.info(`Sent SMS to ${to}: ${msg.sid}`);
    return msg;
  } catch (err) {
    logger.error('Failed to send SMS: ' + err.message);
    throw err;
  }
}

// Express handler for incoming SMS from Twilio
async function twilioWebhookHandler(req, res) {
  try {
    const from = req.body.From || req.body.from;
    const body = req.body.Body || req.body.body || '';
    logger.info(`Received SMS from ${from}: ${body}`);

    const content = `From ${from}: ${body}`;

    // Forward to Discord channel
    if (config.discord.channelId) {
      await sendMessageToChannel(config.discord.channelId, content);
      logger.info('Forwarded SMS to Discord');
    } else {
      logger.warn('DISCORD_CHANNEL_ID not set; cannot forward SMS to Discord');
    }

    // Respond to Twilio with empty TwiML (200 OK)
    res.type('text/xml').send('<Response></Response>');
  } catch (err) {
    logger.error('Error in Twilio webhook handler: ' + err.message);
    res.status(500).send('Server error');
  }
}

module.exports = { twilioWebhookHandler, sendSms };
