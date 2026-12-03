import type { AppData, Deck, Flashcard } from './types'

export function getDeckNameError(name: string, decks: Deck[], editingId: string | null) {
  const normalizedName = name.trim().toLowerCase()

  if (!normalizedName) {
    return 'Enter a deck name.'
  }

  const isDuplicate = decks.some(
    (deck) => deck.id !== editingId && deck.name.trim().toLowerCase() === normalizedName,
  )

  return isDuplicate ? 'A deck with that name already exists.' : ''
}

export function getDeckCounts(flashcards: Flashcard[], now: number) {
  const counts = new Map<string, { total: number; due: number }>()

  for (const card of flashcards) {
    const deckCounts = counts.get(card.deckId) ?? { total: 0, due: 0 }
    deckCounts.total += 1
    deckCounts.due += Number(card.nextReviewAtMs <= now)
    counts.set(card.deckId, deckCounts)
  }

  return counts
}

export function removeDeck(data: AppData, deckId: Deck['id']): AppData {
  return {
    ...data,
    decks: data.decks.filter((deck) => deck.id !== deckId),
    flashcards: data.flashcards.filter((card) => card.deckId !== deckId),
    activeSession: data.activeSession?.deckId === deckId ? null : data.activeSession,
  }
}
