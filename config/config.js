require('dotenv').config();

module.exports = {
  telegram: {
    token: process.env.TELEGRAM_BOT_TOKEN
  },
  server: {
    port: process.env.PORT || 3000
  }
};
