# Leitner Box repository guide

Use [PRD.md](PRD.md) for acceptance criteria and [assignment-en.txt](assignment-en.txt) for the course requirements and grading checklist. Follow the milestones in [README.md](README.md) in order.

## Git workflow

- Never execute `git add`, `git commit`, or push changes. I handle staging and commits.
- After each completed change, provide a `git add` command scoped to the changed files and a `git commit -m "..."` command with one concise, descriptive message.
- Do not include unrelated files in the suggested staging command.
- Keep each commit focused on one task. Split independently reviewable work even when it belongs to the same milestone. Commit the PRD and repository guide before the main application code.

## Development

- Once scaffolded, use `pnpm install`, `pnpm dev`, `pnpm typecheck`, and `pnpm build`. Keep the dependency lockfile tracked.
- Keep file and folder names short and descriptive. Use plain React state near the components that own it and keep Leitner rules independent of React. Use native form features and CSS where they meet the requirements.
- Use precise TypeScript types. Validate data from `localStorage` and imported JSON at the boundary. Avoid `any`, unjustified type assertions, and `@ts-ignore`. Explain added dependencies in the report.
- State what was verified after each change. Before submission, run the assignment's manual checklist, typecheck, and build.

## Bugs to check for

- Invalid JSON and missing required fields, such as a card's box number, can break startup. Exercise both cases from the browser console.
- A timer without cleanup or a rapid second click can grade a card twice. Check timeouts, tab switches, and reloads in timed mode.
- Saving a filtered list can drop cards. Derive search and filter results from the full list and check that clearing filters restores the view.
- Recreating cloze cards on edit can reset review progress. Verify that retained cards keep their IDs, boxes, and review times.

## Report

Keep factual notes during implementation on major prompts, design decisions, dependencies, tests, and agent mistakes with their fixes. At submission, describe the actual workflow in a PDF of at most five pages.
