const express = require('express');
const config = require('./config/config');
const logger = require('./utils/logger');
const telegramController = require('./controllers/telegramController');
const whatsappController = require('./controllers/whatsappController');

// Initialize Express app
const app = express();
app.use(express.json());

// Initialize bots
telegramController.initializeTelegramBot();
whatsappController.initializeWhatsAppClient();

// Basic route for health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Chatbot server is running' });
});

// Start the server
const PORT = config.server.port;
app.listen(PORT, () => {
  logger.info(`Server is running on port ${PORT}`);
});
