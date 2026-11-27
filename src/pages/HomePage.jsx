import { Link } from 'react-router-dom'
import MovieCard from '../components/movies/MovieCard.jsx'
import { searchParams } from '../movies/omdb.js'
import useOmdb from '../movies/useOmdb.js'

export default function HomePage() {
  const result = useOmdb(searchParams('Marvel', 1))
  const movies = result.data?.Search.slice(0, 6) ?? []

  return (
    <main className="lab-page lab-stack">
      <div><h1>Подборка фильмов</h1><p className="lab-muted">Фильмы по запросу Marvel в OMDb</p></div>
      <div><Link to="/search" className="lab-button">Перейти к поиску</Link></div>
      {result.status === 'loading' && <p className="lab-notice lab-loading" role="status">Загрузка подборки…</p>}
      {result.status === 'error' && <p className="lab-notice lab-error" role="alert">{result.message}</p>}
      {result.status === 'success' && (movies.length
        ? <div className="lab-grid">{movies.map(movie => <MovieCard key={movie.imdbID} movie={movie} linkToDetails />)}</div>
        : <p className="lab-notice" role="status">Подборка пуста.</p>)}
    </main>
  )
}
