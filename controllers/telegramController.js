const telegramService = require('../services/telegramService');
const logger = require('../utils/logger');

const initializeTelegramBot = () => {
  logger.info('Initializing Telegram bot...');
  const success = telegramService.initialize();
  
  if (success) {
    logger.info('Telegram bot initialized successfully');
  } else {
    logger.error('Failed to initialize Telegram bot');
  }
};

module.exports = {
  initializeTelegramBot
};
