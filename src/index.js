const express = require('express');
const bodyParser = require('body-parser');
const config = require('./config');
const logger = require('./logger');
const { twilioWebhookHandler } = require('./twilioHandler');
const { initDiscord } = require('./discordClient');

const app = express();

// Twilio sends application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.post('/twilio/sms', twilioWebhookHandler);

app.get('/', (req, res) => res.send('SMS <-> Discord bridge is running'));

async function start() {
  try {
    await initDiscord();
  } catch (err) {
    logger.error('Discord init failed: ' + err.message);
  }

  const port = config.port;
  app.listen(port, () => {
    logger.info(`Server listening on port ${port}`);
  });
}

start();
