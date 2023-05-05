const { listStash } = require('../stashes');

function dailyCounts() {
  return listStash().reduce((acc, entry) => {
    const dateKey = new Date(entry.savedAt).toISOString().split('T')[0];
    acc[dateKey] = (acc[dateKey] || 0) + 1;
    return acc;
  }, {});
}

function summarizeTrend() {
  const stash = listStash();
  const counts = dailyCounts();
  const latest = stash[0];
  return {
    total: stash.length,
    latestId: latest ? latest.id : null,
    latestTag: latest ? latest.tag : null,
    daily: counts
  };
}

module.exports = {
  summarizeTrend
};
