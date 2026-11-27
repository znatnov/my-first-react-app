import { useSearchParams } from 'react-router-dom'
import MovieSearch from '../components/movies/MovieSearch.jsx'

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const query = (params.get('q') ?? '').trim()
  const requestedPage = Number(params.get('page'))
  const page = query && Number.isInteger(requestedPage) && requestedPage >= 1 && requestedPage <= 100
    ? requestedPage
    : 1

  function updateSearch(title, nextPage) {
    const next = new URLSearchParams({ q: title })
    if (nextPage > 1) next.set('page', String(nextPage))
    setParams(next)
  }

  return (
    <main className="lab-page lab-stack">
      <div><h1>Поиск фильмов</h1><p className="lab-muted">Результатами можно поделиться по ссылке</p></div>
      <MovieSearch key={query} query={query} page={page} onSearch={updateSearch} linkToDetails />
    </main>
  )
}
