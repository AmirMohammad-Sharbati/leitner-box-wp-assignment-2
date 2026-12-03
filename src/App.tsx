import { useState } from 'react'
import { HashRouter, Link, NavLink, Navigate, Route, Routes, useParams } from 'react-router'
import { DecksPage } from './DecksPage'
import type { AppData, Deck } from './types'

const pages = [
  { path: '/decks', title: 'Decks' },
  { path: '/flashcards', title: 'Flashcards' },
  { path: '/study', title: 'Study' },
  { path: '/all-cards', title: 'All Cards' },
  { path: '/settings', title: 'Settings' },
]

export function App() {
  const [data, setData] = useState<AppData>({
    decks: [],
    flashcards: [],
    activeSession: null,
    settings: { reviewUnit: 'days' },
  })

  return (
    <HashRouter>
      <header className="app-header">
        <Link className="app-name" to="/decks">
          Leitner Box
        </Link>
        <nav className="app-nav" aria-label="Main navigation">
          {pages.map(({ path, title }) => (
            <NavLink key={path} to={path}>
              {title}
            </NavLink>
          ))}
        </nav>
      </header>
      <main>
        <Routes>
          <Route index element={<Navigate to="/decks" replace />} />
          <Route path="/decks" element={<DecksPage data={data} setData={setData} />} />
          <Route path="/flashcards" element={<DeckFlashcards decks={data.decks} />} />
          <Route path="/flashcards/:deckId" element={<DeckFlashcards decks={data.decks} />} />
          <Route path="/study" element={<h1>Study</h1>} />
          <Route path="/all-cards" element={<h1>All Cards</h1>} />
          <Route path="/settings" element={<h1>Settings</h1>} />
          <Route
            path="*"
            element={
              <>
                <h1>Page not found</h1>
                <p>
                  <Link to="/decks">Back to Decks</Link>
                </p>
              </>
            }
          />
        </Routes>
      </main>
    </HashRouter>
  )
}

function DeckFlashcards({ decks }: { decks: Deck[] }) {
  const { deckId } = useParams()
  const deck = decks.find((item) => item.id === deckId)

  if (deck) {
    return (
      <>
        <h1>{deck.name}</h1>
        <p>No flashcards yet.</p>
      </>
    )
  }

  return (
    <>
      <h1>{deckId ? 'Deck not found' : 'Flashcards'}</h1>
      <p>
        Choose a deck from <Link to="/decks">Decks</Link> to view its flashcards.
      </p>
    </>
  )
}
