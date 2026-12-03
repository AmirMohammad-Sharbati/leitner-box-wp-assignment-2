import { useRef, useState } from 'react'
import type { Dispatch, FormEvent, SetStateAction } from 'react'
import { Link } from 'react-router'
import { getDeckCounts, getDeckNameError, removeDeck } from './decks'
import type { AppData, Deck } from './types'

interface DecksPageProps {
  data: AppData
  setData: Dispatch<SetStateAction<AppData>>
}

export function DecksPage({ data, setData }: DecksPageProps) {
  const [name, setName] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const counts = getDeckCounts(data.flashcards, Date.now())

  function resetForm() {
    setName('')
    setEditingId(null)
    setError('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationError = getDeckNameError(name, data.decks, editingId)

    if (validationError) {
      setError(validationError)
      inputRef.current?.focus()
      return
    }

    const trimmedName = name.trim()

    if (editingId === null) {
      const newDeck = { id: crypto.randomUUID(), name: trimmedName }
      setData((current) => ({ ...current, decks: [...current.decks, newDeck] }))
    } else {
      setData((current) => ({
        ...current,
        decks: current.decks.map((deck) =>
          deck.id === editingId ? { ...deck, name: trimmedName } : deck,
        ),
      }))
    }

    resetForm()
  }

  function handleEdit(deck: Deck) {
    setName(deck.name)
    setEditingId(deck.id)
    setError('')
    inputRef.current?.focus()
  }

  function handleDelete(deck: Deck) {
    const confirmed = window.confirm(
      `Delete “${deck.name}”? This also deletes its cards and any unfinished study session for this deck.`,
    )

    if (!confirmed) {
      return
    }

    setData((current) => removeDeck(current, deck.id))

    if (editingId === deck.id) {
      resetForm()
    }
  }

  return (
    <>
      <h1>Decks</h1>
      <form className="deck-form" onSubmit={handleSubmit}>
        <label htmlFor="deck-name">Deck name</label>
        <div className="deck-form-controls">
          <input
            ref={inputRef}
            id="deck-name"
            required
            value={name}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'deck-name-error' : undefined}
            onChange={(event) => {
              setName(event.target.value)
              setError('')
            }}
          />
          <button type="submit">{editingId === null ? 'Create deck' : 'Save name'}</button>
          {editingId !== null && (
            <button type="button" onClick={resetForm}>Cancel</button>
          )}
        </div>
        {error && (
          <p className="form-error" id="deck-name-error" role="alert">{error}</p>
        )}
      </form>

      {data.decks.length === 0 ? (
        <p>No decks yet.</p>
      ) : (
        <ul className="deck-list">
          {data.decks.map((deck) => {
            const { total, due } = counts.get(deck.id) ?? { total: 0, due: 0 }

            return (
              <li key={deck.id} className="deck-row">
                <div className="deck-details">
                  <Link to={`/flashcards/${encodeURIComponent(deck.id)}`}>{deck.name}</Link>
                  <p>{total} {total === 1 ? 'card' : 'cards'} · {due} due</p>
                </div>
                <div className="deck-actions">
                  <button
                    type="button"
                    aria-label={`Edit ${deck.name}`}
                    onClick={() => handleEdit(deck)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${deck.name}`}
                    onClick={() => handleDelete(deck)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
