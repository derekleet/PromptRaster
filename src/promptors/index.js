const fs = require('fs');
const path = require('path');

const configPath = path.resolve(__dirname, '../../configs/prompt-config.json');

const fallbackPrompts = [
  'What small idea could turn into a weekend mini-project?',
  'Describe a tiny improvement you can make to your workflow today.',
  'What sensation or sound should you remember from this afternoon?'
];

let cachedConfig;

function loadConfig() {
  if (cachedConfig) {
    return cachedConfig;
  }
  if (fs.existsSync(configPath)) {
    try {
      cachedConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    } catch (err) {
      cachedConfig = { base: fallbackPrompts, moods: {} };
    }
  } else {
    cachedConfig = { base: fallbackPrompts, moods: {} };
  }
  return cachedConfig;
}

function randomChoice(list) {
  if (!list || list.length === 0) {
    return null;
  }
  return list[Math.floor(Math.random() * list.length)];
}

function generatePrompt(mood) {
  const config = loadConfig();
  const promptPool = mood && config.moods && config.moods[mood]
    ? config.moods[mood]
    : config.base;
  const prompt = randomChoice(promptPool) || randomChoice(fallbackPrompts);
  return mood ? `${prompt} (mood: ${mood})` : prompt;
}

module.exports = {
  generatePrompt
};
