const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const logger = require('../utils/logger');
const conversationManager = require('../utils/conversationManager');

class WhatsAppService {
  constructor() {
    this.client = null;
    this.userContexts = {}; // Store which context each user is using
  }

  initialize() {
    try {
      // Create a client instance
      this.client = new Client({
        authStrategy: new LocalAuth(),
        puppeteer: {
          headless: true,
          args: ['--no-sandbox', '--disable-setuid-sandbox']
        }
      });

      // Set up event handlers
      this.client.on('qr', (qr) => {
        // Generate and display QR code
        qrcode.generate(qr, { small: true });
        logger.info('QR code generated. Scan with WhatsApp to log in.');
      });

      this.client.on('ready', () => {
        logger.info('WhatsApp client is ready');
      });

      this.client.on('message', this.handleMessage.bind(this));

      // Initialize the client
      this.client.initialize();
      
      return true;
    } catch (error) {
      logger.error('Failed to initialize WhatsApp client', error);
      return false;
    }
  }

  handleMessage(message) {
    const messageText = message.body;
    const userId = message.from; // WhatsApp ID includes the phone number
    
    logger.info(`Received message from WhatsApp user ${userId}: ${messageText}`);
    
    // Check for context switching commands
    if (messageText.startsWith('/context ')) {
      this.handleContextCommand(userId, messageText);
      return;
    }
    
    // Process the message and generate a response
    const response = this.processMessage(messageText, userId);
    
    // Send the response back to the user
    this.sendMessage(userId, response);
  }

  handleContextCommand(userId, message) {
    const parts = message.split(' ');
    if (parts.length < 2) {
      this.sendMessage(userId, 'Please specify a context name. Example: /context support');
      return;
    }
    
    const contextName = parts[1].toLowerCase();
    const availableContexts = conversationManager.getAvailableContexts();
    
    if (!availableContexts.includes(contextName)) {
      this.sendMessage(userId, `Context '${contextName}' not found. Available contexts: ${availableContexts.join(', ')}`);
      return;
    }
    
    // Set the user's context
    this.userContexts[userId] = contextName;
    this.sendMessage(userId, `Switched to '${contextName}' context.`);
  }

  processMessage(message, userId) {
    // Get the appropriate context for this user
    const contextName = this.userContexts[userId] || 'default';
    
    // Get response from conversation manager
    return conversationManager.getResponse(message, contextName);
  }

  sendMessage(to, text) {
    this.client.sendMessage(to, text);
  }
}

module.exports = new WhatsAppService();
