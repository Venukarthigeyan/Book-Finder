import React from 'react'

function coverUrl(book) {
  if (book.cover_i) return `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
  if (book.isbn && book.isbn.length) return `https://covers.openlibrary.org/b/isbn/${book.isbn[0]}-M.jpg`
  return null
}

export default function BookCard({ book }) {
  const img = coverUrl(book)
  const title = book.title || 'No title'
  const authors = book.author_name ? book.author_name.join(', ') : 'Unknown author'
  const year = book.first_publish_year || book.publish_year?.[0] || '—'

  return (
    <article className="card">
      <div className="thumb">
        {img ? (
          <img src={img} alt={`${title} cover`} loading="lazy" />
        ) : (
          <div className="no-thumb">No cover</div>
        )}
      </div>
      <div className="meta">
        <h3>{title}</h3>
        <p className="small">{authors}</p>
        <p className="small">First published: {year}</p>
        {book.edition_key && (
          <p className="tiny">Edition key: {book.edition_key?.[0]}</p>
        )}
      </div>
    </article>
  )
}