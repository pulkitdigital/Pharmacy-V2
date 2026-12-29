import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SearchBar({ className = '' }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function submit(e) {
    e.preventDefault()
    navigate(`/medicines${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`)
    setQuery('')
  }

  return (
    <form onSubmit={submit} role="search" className={`overflow-hidden rounded-lg border-2 border-brand focus-within:ring-3 focus-within:ring-brand/25 ${className}`}>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search medicine by brand or salt name"
        placeholder="Search medicine or salt name"
        className="h-11 min-w-0 flex-1 px-3.5 outline-none placeholder:text-[#5e776f]"
      />
      <button className="bg-brand px-5 font-bold text-white hover:bg-brand-dark">Search</button>
    </form>
  )
}
