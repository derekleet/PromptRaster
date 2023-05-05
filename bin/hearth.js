#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');
const { captureSnippet, listStash, summarizeTags } = require('../src/stashes');
const { generatePrompt } = require('../src/promptors');
const { planRevisit } = require('../src/scheduler');
const { summarizeTrend } = require('../src/analysis/trend');

program.name('hearth').description('HearthLog companion CLI');

program
  .command('capture <text>')
  .description('Save a quick idea or micro-journal entry')
  .option('-t, --tag <tag>', 'Tag this entry and keep it searchable')
  .action((text, options) => {
    const result = captureSnippet(text, options.tag);
    console.log(chalk.green('Captured:'), result.id, '- ‘‘' + result.text + '’’');
  });

program
  .command('prompt')
  .description('Ask HearthLog for a creative prompt or reminder')
  .option('-m, --mood <mood>', 'Guide the prompt with an energy mood')
  .action((options) => {
    console.log(chalk.cyan(generatePrompt(options.mood)));
  });

program
  .command('plan')
  .description('Get a gentle revisit suggestion for stored snippets')
  .action(() => {
    console.log(chalk.yellow(planRevisit()));
  });

program
  .command('stash')
  .description('List what has been captured so far')
  .action(() => {
    const stash = listStash();
    stash.forEach((item) => console.log(chalk.dim(item.id + ': ' + item.text)));
  });

program
  .command('summary')
  .description('Summarize captured tags and their frequency')
  .action(() => {
    const tags = summarizeTags();
    if (!Object.keys(tags).length) {
      console.log(chalk.magenta('No tags recorded yet.'));
      return;
    }
    Object.entries(tags).forEach(([tag, count]) => {
      console.log(chalk.magenta(`${tag}: ${count}`));
    });
  });

program
  .command('analysis')
  .description('Show a quick summary of recent HearthLog activity')
  .action(() => {
    const trend = summarizeTrend();
    console.log(chalk.blueBright(`Logged entries: ${trend.total}`));
    if (!trend.latestId) {
      console.log(chalk.blueBright('No entries to review yet.'));
      return;
    }
    console.log(chalk.blueBright(`Latest entry ${trend.latestId} (${trend.latestTag})`));
    Object.entries(trend.daily).forEach(([day, count]) => {
      console.log(chalk.blueBright(`${day}: ${count}`));
    });
  });

program.parse(process.argv);
