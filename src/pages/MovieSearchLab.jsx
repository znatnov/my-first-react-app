import { useState } from 'react'
import MovieSearch from '../components/movies/MovieSearch.jsx'

export default function MovieSearchLab() {
  const [search, setSearch] = useState({ query: '', page: 1 })

  return (
    <main className="lab-page lab-stack">
      <div><h1>Поиск фильмов</h1><p className="lab-muted">Поиск по названию в OMDb</p></div>
      <MovieSearch {...search} onSearch={(query, page) => setSearch({ query, page })} />
    </main>
  )
}
