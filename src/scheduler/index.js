const { listStash } = require('../stashes');

function planRevisit() {
  const stash = listStash();
  if (!stash.length) {
    return 'No stash yet — capture a thought and HearthLog will gently nudge you back later.';
  }
  const candidate = stash[Math.floor(Math.random() * stash.length)];
  return `Revisit the ${candidate.tag} note captured on ${new Date(candidate.savedAt).toLocaleDateString()} for a quick follow-up.`;
}

module.exports = {
  planRevisit
};
