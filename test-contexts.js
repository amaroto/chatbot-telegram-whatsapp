// Import the conversation manager instance
const conversationManager = require('./utils/conversationManager');

// List all available contexts
console.log('\n=== Available Contexts ===');
const contexts = conversationManager.getAvailableContexts();
console.log(contexts);

// Test responses from different contexts
console.log('\n=== Testing Responses ===');

// Test default context
const defaultContext = 'default';
console.log(`\n[${defaultContext}] Context:`);
console.log(`Q: "hello" -> A: "${conversationManager.getResponse('hello', defaultContext)}"`);

// Test Spanish context
const spanishContext = 'spanish';
console.log(`\n[${spanishContext}] Context:`);
console.log(`Q: "hola" -> A: "${conversationManager.getResponse('hola', spanishContext)}"`);
console.log(`Q: "buenos días" -> A: "${conversationManager.getResponse('buenos días', spanishContext)}"`);

// Test Spanish business context
const businessContext = 'spanish_business';
console.log(`\n[${businessContext}] Context:`);
console.log(`Q: "horario" -> A: "${conversationManager.getResponse('horario', businessContext)}"`);
console.log(`Q: "precios" -> A: "${conversationManager.getResponse('precios', businessContext)}"`);

// Test Spanish personal context
const personalContext = 'spanish_personal';
console.log(`\n[${personalContext}] Context:`);
console.log(`Q: "estoy triste" -> A: "${conversationManager.getResponse('estoy triste', personalContext)}"`);
console.log(`Q: "necesito consejo" -> A: "${conversationManager.getResponse('necesito consejo', personalContext)}"`);

// Test support context
const supportContext = 'support';
console.log(`\n[${supportContext}] Context:`);
console.log(`Q: "problem" -> A: "${conversationManager.getResponse('problem', supportContext)}"`);
console.log(`Q: "help" -> A: "${conversationManager.getResponse('help', supportContext)}"`);

// Test greeting context
const greetingContext = 'greeting';
console.log(`\n[${greetingContext}] Context:`);
console.log(`Q: "good morning" -> A: "${conversationManager.getResponse('good morning', greetingContext)}"`);

// Test fallback responses
console.log('\n=== Testing Fallbacks ===');
console.log(`[${defaultContext}] Unknown query: "${conversationManager.getResponse('something random', defaultContext)}"`);
console.log(`[${spanishContext}] Unknown query: "${conversationManager.getResponse('something random', spanishContext)}"`);
