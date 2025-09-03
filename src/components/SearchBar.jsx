import React, { useState } from 'react'

export default function SearchBar({ onSearch, initialValue = '' }) {
  const [value, setValue] = useState(initialValue)

  function handleSubmit(e) {
    e.preventDefault()
    if (value.trim()) onSearch(value.trim())
  }

  return (
    <form className="search" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search books by title — e.g. 'Harry Potter'"
        value={value}
        onChange={e => setValue(e.target.value)}
        aria-label="Search books"
      />
      <button type="submit" className="btn">Search</button>
    </form>
  )
}