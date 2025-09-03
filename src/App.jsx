import React, { useState } from 'react'
import SearchBar from './components/SearchBar'
import BookCard from './components/BookCard'

export default function App() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)

  async function fetchBooks(q, pageToFetch = 1, append = false) {
    if (!q) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(q)}&page=${pageToFetch}`
      )
      if (!res.ok) throw new Error('Network response was not ok')
      const data = await res.json()
      const docs = data.docs || []
      if (append) {
        setResults(prev => [...prev, ...docs])
      } else {
        setResults(docs)
      }
      setHasMore(docs.length > 0 && docs.length * pageToFetch < (data.numFound || 0))
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  function handleSearch(newQuery) {
    setQuery(newQuery)
    setPage(1)
    fetchBooks(newQuery, 1, false)
  }

  function loadMore() {
    const next = page + 1
    setPage(next)
    fetchBooks(query, next, true)
  }

  return (
    <div className="app-container">
      <header>
        <h1>Book Finder</h1>
        <p className="sub">Search books by title</p>
      </header>

      <SearchBar onSearch={handleSearch} initialValue={query} />

      <main>
        {loading && <p className="info">Loading...</p>}
        {error && <p className="error">Error: {error}</p>}
        {!loading && results.length === 0 && query && !error && (
          <p className="info">No results found for "{query}"</p>
        )}

        <section className="grid">
          {results.map((book, idx) => (
            <BookCard key={`${book.key}-${idx}`} book={book} />
          ))}
        </section>

        {hasMore && (
          <div className="more-wrap">
            <button className="btn" onClick={loadMore} disabled={loading}>
              {loading ? 'Loading...' : 'Load more'}
            </button>
          </div>
        )}
      </main>

      <footer>
        <small>Open Library Search API</small>
      </footer>
    </div>
  )
}