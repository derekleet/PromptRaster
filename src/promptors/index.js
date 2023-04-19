const basePrompts = [
  'What small idea could turn into a weekend mini-project?',
  'Describe a tiny improvement you can make to your workflow today.',
  'What sensation or sound should you remember from this afternoon?' 
];

function generatePrompt(mood) {
  const promptIndex = Math.floor(Math.random() * basePrompts.length);
  const prompt = basePrompts[promptIndex];
  return mood ? `${prompt} (mood: ${mood})` : prompt;
}

module.exports = {
  generatePrompt
};
