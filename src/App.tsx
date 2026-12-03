import { HashRouter, Link, NavLink, Navigate, Route, Routes } from 'react-router'

const pages = [
  { path: '/decks', title: 'Decks' },
  { path: '/flashcards', title: 'Flashcards' },
  { path: '/study', title: 'Study' },
  { path: '/all-cards', title: 'All Cards' },
  { path: '/settings', title: 'Settings' },
]

export function App() {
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
          {pages.map(({ path, title }) => (
            <Route
              key={path}
              path={path}
              element={
                <>
                  <h1>{title}</h1>
                  {path === '/flashcards' && (
                    <p>
                      Choose a deck from <Link to="/decks">Decks</Link> to view its flashcards.
                    </p>
                  )}
                </>
              }
            />
          ))}
          <Route path="/flashcards/:deckId" element={<h1>Flashcards</h1>} />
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
