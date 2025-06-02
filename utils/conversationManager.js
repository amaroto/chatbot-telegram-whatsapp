const fs = require('fs');
const path = require('path');
const logger = require('./logger');

class ConversationManager {
  constructor() {
    this.dataDir = path.join(__dirname, '../data');
    this.contexts = {};
    this.loadAllContexts();
  }

  loadAllContexts() {
    try {
      // Get all JSON files in the data directory
      const files = fs.readdirSync(this.dataDir).filter(file => file.endsWith('.json'));
      
      // Load each context file
      files.forEach(file => {
        const contextName = path.basename(file, '.json');
        this.loadContextFromFile(contextName);
      });
      
      logger.info(`Loaded ${Object.keys(this.contexts).length} conversation contexts`);
      
      // Ensure default context exists
      if (!this.contexts['default']) {
        this.contexts['default'] = {
          responses: {},
          fallback: "I'm not sure how to respond to that."
        };
        this.saveContextToFile('default');
      }
    } catch (error) {
      logger.error('Failed to load conversation contexts', error);
      // Initialize with empty default context if files don't exist
      this.contexts = {
        default: {
          responses: {},
          fallback: "I'm not sure how to respond to that."
        }
      };
    }
  }

  loadContextFromFile(contextName) {
    const filePath = path.join(this.dataDir, `${contextName}.json`);
    try {
      if (fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath, 'utf8');
        this.contexts[contextName] = JSON.parse(data);
        logger.info(`Loaded context: ${contextName}`);
      }
    } catch (error) {
      logger.error(`Failed to load context: ${contextName}`, error);
    }
  }

  saveContextToFile(contextName) {
    const filePath = path.join(this.dataDir, `${contextName}.json`);
    try {
      const data = JSON.stringify(this.contexts[contextName], null, 2);
      fs.writeFileSync(filePath, data, 'utf8');
      logger.info(`Saved context: ${contextName}`);
      return true;
    } catch (error) {
      logger.error(`Failed to save context: ${contextName}`, error);
      return false;
    }
  }

  getContext(contextName = 'default') {
    return this.contexts[contextName] || this.contexts['default'] || {
      responses: {},
      fallback: "I'm not sure how to respond to that."
    };
  }

  getAvailableContexts() {
    return Object.keys(this.contexts);
  }

  addContext(contextName, responses, fallback) {
    this.contexts[contextName] = {
      responses: responses || {},
      fallback: fallback || "I'm not sure how to respond to that."
    };
    return this.saveContextToFile(contextName);
  }

  updateContext(contextName, responses, fallback) {
    if (!this.contexts[contextName]) {
      return this.addContext(contextName, responses, fallback);
    }

    if (responses) {
      this.contexts[contextName].responses = {
        ...this.contexts[contextName].responses,
        ...responses
      };
    }

    if (fallback) {
      this.contexts[contextName].fallback = fallback;
    }

    return this.saveContextToFile(contextName);
  }

  removeContext(contextName) {
    if (contextName === 'default') {
      logger.error('Cannot remove the default context');
      return false;
    }

    const filePath = path.join(this.dataDir, `${contextName}.json`);
    
    if (this.contexts[contextName]) {
      delete this.contexts[contextName];
      
      try {
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
          logger.info(`Removed context file: ${contextName}.json`);
        }
        return true;
      } catch (error) {
        logger.error(`Failed to remove context file: ${contextName}.json`, error);
        return false;
      }
    }

    return true; // Context doesn't exist, so technically it's already removed
  }

  getResponse(message, contextName = 'default') {
    const context = this.getContext(contextName);
    const lowerMessage = message.toLowerCase().trim();

    // Check for exact matches first
    if (context.responses[lowerMessage]) {
      return context.responses[lowerMessage];
    }

    // Check for partial matches
    for (const key in context.responses) {
      if (lowerMessage.includes(key)) {
        return context.responses[key];
      }
    }

    // Return fallback response if no match found
    return context.fallback;
  }
}

module.exports = new ConversationManager();
