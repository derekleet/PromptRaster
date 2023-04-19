function planRevisit() {
  const hints = [
    'Revisit your idea tomorrow night for 20 minutes.',
    'Give the captured snippet a one-minute voice memo next time you commute.',
    'Schedule a quick sketch session 3 evenings from now to explore it further.'
  ];
  return hints[Math.floor(Math.random() * hints.length)];
}

module.exports = {
  planRevisit
};
