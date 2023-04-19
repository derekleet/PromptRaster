const path = require('path');

function captureSnippet(text, tag) {
  return {
    id: `h-${Date.now()}`,
    text,
    tag: tag || 'note',
    savedAt: new Date().toISOString()
  };
}

function listStash() {
  return [];
}

module.exports = {
  captureSnippet,
  listStash
};
