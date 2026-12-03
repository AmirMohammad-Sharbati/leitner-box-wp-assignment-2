# Leitner Box

A browser-based flashcard app for Sharif University's Web Programming course. It uses React and TypeScript and stores decks, cards, review progress, and settings in the browser. See [PRD.md](PRD.md) for acceptance criteria.

## Local development

Use Node.js 20.19 or later on Node 20, or Node.js 22.12 or later, and pnpm 10.34.9.

```sh
pnpm install
pnpm dev
pnpm typecheck
pnpm build
```

Open the URL printed by `pnpm dev` to manage decks. Run
`pnpm preview` after building to serve the production output locally.

On **Decks**, enter a name to create a deck, select its name to open it, or use
**Edit** and **Delete** to manage it. Names must be unique regardless of
capitalization. Deck changes are kept while navigating within the app and
reset on reload until local storage is implemented.

## Implementation plan

Each milestone ends with a working change to review. Commit independently reviewable changes separately within a milestone.

1. **Prepare the repository.** Review and commit the PRD and repository guide before application code. Add the ignore rules and this README.
2. **Set up React and TypeScript.** Scaffold with Vite and pnpm, define the deck, card, session, and settings types, and add navigation between the required pages.
3. **Manage decks and cards.** Add validated forms, deck counts, and confirmed deck deletion. Persist the app state automatically and verify recovery from incomplete JSON and a card with no box.
4. **Schedule reviews.** Write the five-box table for correct and incorrect answers first, then implement the matching rules outside React. Verify destination boxes and intervals in both days and minutes.
5. **Build normal study.** Sketch the question, answer, and results states and their transitions. Add the ordered due queue, progress, early exit, save and resume, and final statistics.
6. **Add timed study.** Use a 15-second deadline with a final-five-second warning. Check that timers clean up, tab switching respects the deadline, reload starts a fresh timer, and repeated clicks cannot grade twice.
7. **Add All Cards and finish the core UI.** Combine search and due-status filters. Add validated JSON export and import. Verify responsive layouts, empty/error/loading states, and reduced motion.
8. **Add cloze cards.** Generate one card per blank. Test adding and removing blanks and confirm that retained cards keep their review state.
9. **Add the bonus features.** Implement Undo/Redo for normal study and the independent written quiz in separate commits.
10. **Verify and submit.** Run the manual checklist, typecheck, and production build. Check the README commands and complete the PDF report.

## Submission

Track the source, shared configuration, package manifest, and lockfile. Submit the repository and a PDF report of at most five pages. Keep notes during each milestone so the final report can explain the data model and its rationale, the separation of Leitner logic from the UI, dependency choices, the main prompts, and two or three actual agent mistakes and how they were fixed.
