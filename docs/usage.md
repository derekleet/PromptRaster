# Usage Notes

1. `npm start capture "text"` will write a new snippet with the supplied text and optional `--tag` flag.
2. Run `npm start prompt` whenever you need a quick spark; pass `--mood calm` or `--mood energized` to guide the tone.
3. `npm start plan` will surface the next stash entry you might revisit.
4. Use `npm start stash` to list everything that has been saved so far; it shows the ID and brief text.
5. `npm start summary` prints out how many entries live under each tag.

Keep `data/stash.json` in version control so you can revisit the timeline of ideas later; it is intentionally simple JSON.
