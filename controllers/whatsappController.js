const whatsappService = require('../services/whatsappService');
const logger = require('../utils/logger');

const initializeWhatsAppClient = () => {
  logger.info('Initializing WhatsApp client...');
  const success = whatsappService.initialize();
  
  if (success) {
    logger.info('WhatsApp client initialized successfully');
  } else {
    logger.error('Failed to initialize WhatsApp client');
  }
};

module.exports = {
  initializeWhatsAppClient
};
