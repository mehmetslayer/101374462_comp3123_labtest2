import { useState } from 'react'

const QUICK_CITIES = ['Toronto', 'Vancouver', 'London', 'Istanbul', 'Tokyo']

function SearchBar({ onSearch, unit, onUnitChange }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(query)
  }

  return (
    <div className="search">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            onSearch(e.target.value)
          }}
          placeholder="Search a city..."
        />
        <button type="submit">Search</button>
        <div className="unit-toggle">
          {['C', 'F'].map((u) => (
            <button
              key={u}
              type="button"
              className={unit === u ? 'active' : ''}
              onClick={() => onUnitChange(u)}
            >
              °{u}
            </button>
          ))}
        </div>
      </form>

      <div className="quick-cities">
        {QUICK_CITIES.map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => {
              setQuery(city)
              onSearch(city)
            }}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  )
}

export default SearchBar