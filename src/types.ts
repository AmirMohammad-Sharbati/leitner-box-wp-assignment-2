export type BoxNumber = 1 | 2 | 3 | 4 | 5
export type ReviewUnit = 'days' | 'minutes'
export type StudyMode = 'normal' | 'timed'
export type StudyOutcome = 'correct' | 'incorrect' | 'timeout'

export interface Deck {
  id: string
  name: string
}

export interface Flashcard {
  id: string
  deckId: Deck['id']
  question: string
  answer: string
  box: BoxNumber
  nextReviewAtMs: number
}

export interface StudyAnswer {
  cardId: Flashcard['id']
  outcome: StudyOutcome
  previousBox: BoxNumber
  nextBox: BoxNumber
}

export interface StudySession {
  deckId: Deck['id']
  mode: StudyMode
  startedAtMs: number
  cardIds: Flashcard['id'][]
  answers: StudyAnswer[]
}

export interface Settings {
  reviewUnit: ReviewUnit
}

export interface AppData {
  decks: Deck[]
  flashcards: Flashcard[]
  activeSession: StudySession | null
  settings: Settings
}
