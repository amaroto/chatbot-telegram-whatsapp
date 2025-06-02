const conversationManager = require('./conversationManager');
const logger = require('./logger');
const fs = require('fs');
const path = require('path');

// Command line utility to manage conversation contexts
const args = process.argv.slice(2);
const command = args[0]?.toLowerCase();

if (!command) {
  showHelp();
  process.exit(0);
}

switch (command) {
  case 'list':
    listContexts();
    break;
  case 'add':
    if (args.length < 2) {
      console.log('Error: Missing context name');
      showHelp();
      process.exit(1);
    }
    addContext(args[1]);
    break;
  case 'remove':
    if (args.length < 2) {
      console.log('Error: Missing context name');
      showHelp();
      process.exit(1);
    }
    removeContext(args[1]);
    break;
  case 'add-response':
    if (args.length < 4) {
      console.log('Error: Missing parameters');
      showHelp();
      process.exit(1);
    }
    addResponse(args[1], args[2], args.slice(3).join(' '));
    break;
  case 'export':
    if (args.length < 2) {
      console.log('Error: Missing context name');
      showHelp();
      process.exit(1);
    }
    exportContext(args[1]);
    break;
  case 'import':
    if (args.length < 2) {
      console.log('Error: Missing file path');
      showHelp();
      process.exit(1);
    }
    importContext(args[1]);
    break;
  case 'help':
    showHelp();
    break;
  default:
    console.log(`Unknown command: ${command}`);
    showHelp();
    process.exit(1);
}

function listContexts() {
  const availableContexts = conversationManager.getAvailableContexts();
  console.log('\nAvailable contexts:');
  console.log('==================');
  
  availableContexts.forEach(contextName => {
    const context = conversationManager.getContext(contextName);
    const responseCount = Object.keys(context.responses).length;
    console.log(`\n${contextName}:`);
    console.log(`  Responses: ${responseCount}`);
    console.log(`  Fallback: "${context.fallback}"`);
    
    if (responseCount > 0) {
      console.log('  Sample responses:');
      const sampleKeys = Object.keys(context.responses).slice(0, 3);
      sampleKeys.forEach(key => {
        console.log(`    "${key}": "${context.responses[key]}"`);
      });
      
      if (responseCount > 3) {
        console.log(`    ... and ${responseCount - 3} more`);
      }
    }
  });
}

function addContext(contextName) {
  const fallback = "I'm not sure how to respond to that in this context.";
  const success = conversationManager.addContext(contextName, {}, fallback);
  
  if (success) {
    console.log(`Context '${contextName}' added successfully.`);
  } else {
    console.log(`Failed to add context '${contextName}'.`);
  }
}

function removeContext(contextName) {
  const success = conversationManager.removeContext(contextName);
  
  if (success) {
    console.log(`Context '${contextName}' removed successfully.`);
  } else {
    console.log(`Failed to remove context '${contextName}'.`);
  }
}

function addResponse(contextName, trigger, response) {
  if (!conversationManager.contexts[contextName]) {
    console.log(`Context '${contextName}' doesn't exist. Creating it first.`);
    conversationManager.addContext(contextName, {}, "I'm not sure how to respond to that in this context.");
  }
  
  const responses = {};
  responses[trigger.toLowerCase()] = response;
  
  const success = conversationManager.updateContext(contextName, responses);
  
  if (success) {
    console.log(`Response added to '${contextName}' context:`);
    console.log(`  Trigger: "${trigger}"`);
    console.log(`  Response: "${response}"`);
  } else {
    console.log(`Failed to add response to '${contextName}' context.`);
  }
}

function exportContext(contextName) {
  const context = conversationManager.getContext(contextName);
  if (!context) {
    console.log(`Context '${contextName}' not found.`);
    return;
  }
  
  const exportPath = path.join(process.cwd(), `${contextName}_export.json`);
  try {
    fs.writeFileSync(exportPath, JSON.stringify(context, null, 2), 'utf8');
    console.log(`Context '${contextName}' exported to ${exportPath}`);
  } catch (error) {
    console.log(`Failed to export context: ${error.message}`);
  }
}

function importContext(filePath) {
  try {
    const fullPath = path.resolve(filePath);
    if (!fs.existsSync(fullPath)) {
      console.log(`File not found: ${fullPath}`);
      return;
    }
    
    const data = fs.readFileSync(fullPath, 'utf8');
    const context = JSON.parse(data);
    
    if (!context.responses || typeof context.fallback !== 'string') {
      console.log('Invalid context format in the file.');
      return;
    }
    
    // Extract context name from filename
    const contextName = path.basename(fullPath, '.json').replace('_export', '');
    
    const success = conversationManager.addContext(
      contextName, 
      context.responses, 
      context.fallback
    );
    
    if (success) {
      console.log(`Context '${contextName}' imported successfully.`);
    } else {
      console.log(`Failed to import context '${contextName}'.`);
    }
  } catch (error) {
    console.log(`Failed to import context: ${error.message}`);
  }
}

function showHelp() {
  console.log(`
Context Manager - Utility to manage chatbot conversation contexts

Usage:
  node utils/contextManager.js <command> [options]

Commands:
  list                                  List all available contexts
  add <contextName>                     Add a new context
  remove <contextName>                  Remove a context
  add-response <context> <trigger> <response>  Add a response to a context
  export <contextName>                  Export a context to a JSON file
  import <filePath>                     Import a context from a JSON file
  help                                  Show this help message

Examples:
  node utils/contextManager.js list
  node utils/contextManager.js add customer-service
  node utils/contextManager.js add-response greeting "hello there" "Hello! How can I assist you today?"
  node utils/contextManager.js export spanish
  node utils/contextManager.js import ./my_context.json
  node utils/contextManager.js remove outdated-context
  `);
}
