# Leitner Box

Build a React and TypeScript app for organizing flashcards and reviewing them on a Leitner schedule. The app runs entirely in the browser and saves its state in `localStorage`. Users can navigate between Decks, a deck's Flashcards, Study, All Cards, and Settings.

## Required features and acceptance criteria

### Decks, cards, and storage

- Users can create, view, edit, and delete decks and their flashcards. Each deck has a unique ID and a unique, nonempty name. The deck list shows total and due card counts. Deleting a deck requires confirmation and removes its cards and any unfinished session for that deck.
- Each flashcard has a unique ID, nonempty question and answer, deck ID, box number from 1 to 5, and next review time. A new card starts in box 1 and is immediately due.
- Decks, flashcards, review state, the unfinished session, and settings save automatically and survive closing or reloading the page. Empty or invalid stored data leaves the app usable.

### Scheduling and study

- Scheduling is independent of React. A correct answer advances a card by one box, up to box 5. An incorrect answer returns it to box 1. The next review time uses the destination box's interval of 1, 2, 4, 8, or 16 days. A test setting uses the same intervals in minutes.
- A session takes due cards from one deck and shows them in ascending review-time order. A card is due when its review time is at or before the current time. Start a session only when the deck has a due card. Otherwise, show its earliest upcoming review, or an empty state if the deck has no cards.
- Show the question before revealing the answer, then let the user choose “I knew it” or “I didn't know it.” Show the session's card count and running correct and incorrect totals. Save the updated card and session progress after each answer before showing the next card.
- Allow one unfinished session at a time. Reloading resumes on the same card with earlier answers intact. Ending early leaves unanswered cards unchanged. Results show correct and incorrect counts, success percentage, duration, and the number of cards that changed boxes.
- In timed mode, the 15-second deadline starts when the question appears and runs through answer submission. Show a visual warning in the last five seconds. A timeout counts as incorrect exactly once and advances the session. Switching tabs respects the elapsed time. Reloading gives the current card a fresh 15 seconds. The results include the timeout count.

### Search, exchange, and cloze

- All Cards searches both question and answer text, with case-insensitive English matching. Search works together with the Due, Not Due, and All filters.
- A JSON export includes decks and cards with their review state and enough information to edit cloze sources after reimport. Validate the entire import before applying it. The import action clearly states that a valid file replaces existing decks and cards and clears unfinished study progress. Settings are kept. Invalid files leave existing data intact.
- Each `[[blank]]` in a cloze source generates its own card with an independent box and next review time. A question hides that card's blank and its answer reveals it. Reject malformed markers and text without blanks. When editing, match unchanged blank text by occurrence order for repeats. Retained cards keep their IDs, boxes, and review times. Added blanks create cards and removed blanks delete their cards.

### Interface and code quality

- The interface works on mobile and desktop, with appropriate empty, error, and loading states. CSS variables define a limited palette and consistent spacing and type scales. The study page keeps the card in focus. Any motion respects `prefers-reduced-motion` and allows immediate answer reveal.
- Use explicit TypeScript types for the app's data and validate input from storage and JSON files. Keep scheduling separate from the UI, use descriptive file and folder names, and avoid duplicated logic and unnecessary dependencies. Typecheck and production build must pass.

## Bonus features

- In normal study, Undo restores the latest answer's card state and session statistics, and Redo reapplies it. A new answer clears pending Redo. History clears when the session ends or the page reloads. Timed sessions disable Undo and Redo.
- A written quiz lets users type an answer for each question in a chosen deck, then shows the grade and correct answer. Comparison ignores leading and trailing whitespace. Final results show correct and incorrect counts and, for every mistake, the question, submitted answer, and correct answer. Quizzes leave Leitner boxes and review times unchanged.

## Out of scope

Accounts, a backend, cloud synchronization, shared decks, and rich-media cards.
