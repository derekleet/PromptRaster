const fs = require('fs');
const path = require('path');

const stashPath = path.resolve(__dirname, '../../data/stash.json');

function ensureStashFile() {
  if (!fs.existsSync(stashPath)) {
    fs.writeFileSync(stashPath, '[]', 'utf8');
  }
}

function readStash() {
  ensureStashFile();
  const raw = fs.readFileSync(stashPath, 'utf8');
  return JSON.parse(raw);
}

function writeStash(content) {
  fs.writeFileSync(stashPath, JSON.stringify(content, null, 2), 'utf8');
}

function captureSnippet(text, tag) {
  const stash = readStash();
  const entry = {
    id: `h-${Date.now()}`,
    text,
    tag: tag || 'note',
    savedAt: new Date().toISOString()
  };
  stash.unshift(entry);
  writeStash(stash);
  return entry;
}

function listStash() {
  return readStash();
}

function summarizeTags() {
  const stash = readStash();
  return stash.reduce((acc, entry) => {
    const bucket = entry.tag || 'note';
    acc[bucket] = (acc[bucket] || 0) + 1;
    return acc;
  }, {});
}

module.exports = {
  captureSnippet,
  listStash,
  summarizeTags
};
