const { Client, GatewayIntentBits } = require('discord.js');
const config = require('./config');
const logger = require('./logger');
const { sendSms } = require('./twilioHandler');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

function initDiscord() {
  client.once('ready', () => {
    logger.info(`Discord client ready as ${client.user.tag}`);
  });

  client.on('messageCreate', async (message) => {
    try {
      // Ignore bot messages
      if (message.author.bot) return;
      if (message.channel.id !== config.discord.channelId) return;

      const body = `From Discord (${message.author.username}): ${message.content}`;
      if (!config.targetPhoneNumber) {
        logger.warn('TARGET_PHONE_NUMBER not set; skipping SMS send');
        return;
      }

      await sendSms(config.targetPhoneNumber, body);
      logger.info(`Forwarded Discord message to ${config.targetPhoneNumber}`);
    } catch (err) {
      logger.error(`Error handling Discord message: ${err.message}`);
    }
  });

  return client.login(config.discord.token).catch(err => {
    logger.error('Failed to login Discord client: ' + err.message);
    throw err;
  });
}

async function sendMessageToChannel(channelId, content) {
  const channel = await client.channels.fetch(channelId).catch(err => {
    logger.error('Failed to fetch channel: ' + err.message);
    return null;
  });
  if (!channel) return null;
  return channel.send(content);
}

module.exports = { initDiscord, sendMessageToChannel };
