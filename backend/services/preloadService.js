const { preloadNews } = require('./newsService');

// Run preload on server start
preloadNews().catch(console.error);

module.exports = { preloadNews };