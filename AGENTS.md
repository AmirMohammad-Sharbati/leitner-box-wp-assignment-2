# Leitner Box repository guide

Use [PRD.md](PRD.md) for acceptance criteria and [README.md](README.md) for the implementation milestones. Use the local `assignment-en.txt` as a reference for the course requirements and grading checklist when it is available.

## Git workflow

- Never execute `git add`, `git commit`, or push changes. I handle staging and commits.
- After each completed change, provide a `git add` command scoped to the changed files and a `git commit -m "..."` command with a single-line message that names the behavior or outcome of the change in concrete terms.
- Do not include unrelated files in the suggested staging command.
- Keep each commit focused on one task. Split independently reviewable work even when it belongs to the same milestone. Commit the PRD and repository guide before the main application code.
- The TA reviews all committed files. Keep the course handout and local English translation outside the submission history.

## Milestone review

- Implement one milestone at a time. At the end of each update, summarize what changed and what was tested, give the scoped Git commands, and state the next step. Wait for my acknowledgment before starting the next milestone.
- Test each implemented feature during its milestone. Exercise its normal app flow and relevant edge cases. Report any checks that could not be run.

## Development

- Once scaffolded, use `pnpm install`, `pnpm dev`, `pnpm typecheck`, and `pnpm build`. Keep the dependency lockfile tracked.
- Keep file and folder names short and descriptive. Use plain React state near the components that own it and keep Leitner rules independent of React. Use native form features and CSS where they meet the requirements.
- Use precise TypeScript types. Validate data from `localStorage` and imported JSON at the boundary. Avoid `any`, unjustified type assertions, and `@ts-ignore`. Explain added dependencies in the report.
- Before submission, run the assignment's manual checklist, typecheck, and build.

## Bugs to check for

- Invalid JSON and missing required fields, such as a card's box number, can break startup. Exercise both cases from the browser console.
- A timer without cleanup or a rapid second click can grade a card twice. Check timeouts, tab switches, and reloads in timed mode.
- Saving a filtered list can drop cards. Derive search and filter results from the full list and check that clearing filters restores the view.
- Recreating cloze cards on edit can reset review progress. Verify that retained cards keep their IDs, boxes, and review times.

## Report

Keep factual notes during implementation on major prompts, design decisions, dependencies, tests, and agent mistakes with their fixes. At submission, describe the actual workflow in a PDF of at most five pages.
