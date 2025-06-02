const TelegramBot = require('node-telegram-bot-api');
const config = require('../config/config');
const logger = require('../utils/logger');
const conversationManager = require('../utils/conversationManager');

class TelegramService {
  constructor() {
    this.bot = null;
    this.userContexts = {}; // Store which context each user is using
  }

  initialize() {
    try {
      // Create a bot instance
      this.bot = new TelegramBot(config.telegram.token, { polling: true });
      logger.info('Telegram bot initialized');
      
      // Set up message handler
      this.bot.on('message', this.handleMessage.bind(this));
      
      return true;
    } catch (error) {
      logger.error('Failed to initialize Telegram bot', error);
      return false;
    }
  }

  handleMessage(msg) {
    const chatId = msg.chat.id;
    const messageText = msg.text || '';
    const userId = msg.from.id.toString();
    
    logger.info(`Received message from Telegram user ${userId}: ${messageText}`);
    
    // Check for context switching commands
    if (messageText.startsWith('/context ')) {
      this.handleContextCommand(chatId, userId, messageText);
      return;
    }
    
    // Process the message and generate a response
    const response = this.processMessage(messageText, userId);
    
    // Send the response back to the user
    this.sendMessage(chatId, response);
  }

  handleContextCommand(chatId, userId, message) {
    const parts = message.split(' ');
    if (parts.length < 2) {
      this.sendMessage(chatId, 'Please specify a context name. Example: /context support');
      return;
    }
    
    const contextName = parts[1].toLowerCase();
    const availableContexts = conversationManager.getAvailableContexts();
    
    if (!availableContexts.includes(contextName)) {
      this.sendMessage(chatId, `Context '${contextName}' not found. Available contexts: ${availableContexts.join(', ')}`);
      return;
    }
    
    // Set the user's context
    this.userContexts[userId] = contextName;
    this.sendMessage(chatId, `Switched to '${contextName}' context.`);
  }

  processMessage(message, userId) {
    // Get the appropriate context for this user
    const contextName = this.userContexts[userId] || 'default';
    
    // Get response from conversation manager
    return conversationManager.getResponse(message, contextName);
  }

  sendMessage(chatId, text) {
    this.bot.sendMessage(chatId, text);
  }
}

module.exports = new TelegramService();
