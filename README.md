# HearthLog

HearthLog is a solo passion project aiming to capture the flutter of everyday creativity and mental notes in a lightweight CLI tool. The idea is to treat the terminal as a quick sketchbook where I can document ideas, plan micro projects, and store snippets without losing the whisper of the day.

## Vision
- Help me collect micro-prompts, project ideas, and journaling cues while commuting or waiting for builds.
- Provide a low-friction way to capture TODOs, creative sparks, and context for later reflection.
- Let the data drive gentle scheduling suggestions, inspired by an analog notebook that suggests when to revisit a thought.

## Anatomy
- `bin/hearth`: CLI entry point that orchestrates commands for prompt generation, capture, and scheduling.
- `src/stashes`: handles snippet storage for ideas, moods, and quick tasks.
- `src/promptors`: generates context-aware prompts and micro-classifications.
- `src/scheduler`: makes suggestions for revisiting snippets based on tags, cadence, and energy level.
- `docs/notes.md`: living notes about workflows, experiments, and manual commands.

## Workflow
1. Run `npm start` with a mode (`capture`, `prompt`, `plan`) to see relevant helpers.
2. Inspect the structured stash files in `data/` for mood logs, snippets, and schedule hints.
3. Iterate on prompts and weights from `configs/prompt-config.json` to keep things feeling personal.

This repo is intentionally lightweight and avoids heavy dependencies so I can keep tweaking while waiting for other tasks to finish.

## CLI Commands

- `hearth capture <text>` saves a quick note or idea with optional `--tag` or `--mood`.
- `hearth prompt` gives a prompt tailored to moods such as `calm` or `energized`.
- `hearth plan` surfaces one stash entry to revisit later.
- `hearth stash` prints every arrived snippet with its id.
- `hearth summary` aggregates tag counts so I know what themes are surfacing.
- `hearth analysis` reports captured totals and daily trends.
