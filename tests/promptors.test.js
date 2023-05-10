const assert = require('assert');
const { generatePrompt } = require('../src/promptors');

const calmPrompt = generatePrompt('calm');
assert.strictEqual(typeof calmPrompt, 'string', 'prompt should be a string');
assert.ok(calmPrompt.includes('mood: calm'), 'calm prompt should mention mood');

console.log('promptor tests passed');
