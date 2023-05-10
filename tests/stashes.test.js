const assert = require('assert');
const { listStash, summarizeTags } = require('../src/stashes');

const stash = listStash();
assert.ok(Array.isArray(stash), 'stash should be an array');

const tagSummary = summarizeTags();
assert.strictEqual(typeof tagSummary, 'object', 'summary should be an object');

console.log('stash tests passed');
