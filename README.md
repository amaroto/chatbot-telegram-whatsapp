# Multi-Platform Chatbot

A Node.js chatbot application that works seamlessly with both WhatsApp and Telegram messaging platforms. The chatbot uses a context-based conversation system that allows for customized responses based on different conversation contexts.

## Features

- **Multi-Platform Support**: Works with both WhatsApp and Telegram
- **Context-Based Conversations**: Switch between different conversation contexts
- **Customizable Responses**: Define responses for specific messages in each context
- **Fallback Responses**: Default responses when no match is found
- **Easy to Extend**: Simple architecture for adding new features
- **Logging System**: Comprehensive logging for monitoring and debugging

## Prerequisites

- Node.js (v14 or higher)
- npm
- A Telegram bot token (get it from [BotFather](https://t.me/botfather))
- A WhatsApp account for authentication

## Installation

1. Clone this repository
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file in the root directory with the following content:
   ```
   TELEGRAM_BOT_TOKEN=your_telegram_bot_token
   PORT=3000
   ```
4. Start the bot:
   ```
   npm start
   ```
   
For development with auto-restart:
```
npm run dev
```

## WhatsApp Setup

When you start the application for the first time, a QR code will be displayed in the console. Scan this QR code with WhatsApp on your phone to log in. The authentication data will be stored locally, so you won't need to scan the QR code every time you restart the bot.

## Usage

### Basic Interaction
Simply send a message to your bot on either WhatsApp or Telegram, and it will respond based on the current conversation context.

### Switching Contexts
To switch between different conversation contexts, send a message with the following format:
```
/context [context_name]
```

For example:
```
/context support
```

The bot will confirm the context switch and start using responses from that context.

## Conversation Contexts

The bot uses JSON files in the `data` directory to define different conversation contexts. Each context file contains:

- A set of message-response pairs
- A fallback response for when no match is found

You can add new contexts by creating new JSON files in the `data` directory.

## Project Structure

- `app.js` - Main application entry point
- `config/` - Configuration files
- `controllers/` - Platform-specific controllers
- `services/` - Platform-specific service implementations
- `utils/` - Utility functions including conversation management
- `data/` - Conversation context files

## Extending the Bot

### Adding New Responses
To add new responses to an existing context, update the corresponding JSON file in the `data` directory.

### Creating New Contexts
Create a new JSON file in the `data` directory with the following structure:
```json
{
  "responses": {
    "hello": "Hello! How can I help you?",
    "help": "I can assist you with various tasks."
  },
  "fallback": "I'm not sure how to respond to that."
}
```

### Adding New Features
You can extend the bot's functionality by modifying the service classes in the `services` directory.

## License

ISC
