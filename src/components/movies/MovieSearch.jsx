import { useState } from 'react'
import { hasOmdbKey, missingKeyMessage, searchParams } from '../../movies/omdb.js'
import useOmdb from '../../movies/useOmdb.js'
import MovieCard from './MovieCard.jsx'

const historyKey = 'web-labs:movie-search-history'

function readHistory() {
  try {
    const history = JSON.parse(localStorage.getItem(historyKey) ?? '[]')
    return Array.isArray(history) ? history.filter(item => typeof item === 'string').slice(0, 5) : []
  } catch {
    return []
  }
}

export default function MovieSearch({ query, page, onSearch, linkToDetails = false }) {
  const [draft, setDraft] = useState(query)
  const [years, setYears] = useState({ from: '', to: '' })
  const [validation, setValidation] = useState('')
  const [history, setHistory] = useState(readHistory)
  const [revision, setRevision] = useState(0)
  const result = useOmdb(query ? searchParams(query, page) : null, revision)
  const isLoading = result.status === 'loading'
  const filtered = result.data?.Search.filter(movie => {
    const year = Number.parseInt(movie.Year, 10)
    return (!years.from || year >= Number(years.from)) && (!years.to || year <= Number(years.to))
  })
  const invalidYears = years.from && years.to && Number(years.from) > Number(years.to)
  const lastPage = Math.max(1, Math.min(100, Math.ceil(Number(result.data?.totalResults) / 10) || 1))

  function submit(title) {
    if (isLoading) return
    const trimmed = title.trim()
    if (!trimmed) {
      setValidation('Введите название фильма.')
      return
    }

    setValidation('')
    setDraft(trimmed)
    if (hasOmdbKey) {
      const updated = [trimmed, ...history.filter(item => item.toLowerCase() !== trimmed.toLowerCase())].slice(0, 5)
      setHistory(updated)
      try {
        localStorage.setItem(historyKey, JSON.stringify(updated))
      } catch {
        // История остаётся доступной до закрытия страницы.
      }
    }
    if (trimmed === query && page === 1) setRevision(current => current + 1)
    else onSearch(trimmed, 1)
  }

  return (
    <section className="lab-stack" aria-label="Поиск и результаты" aria-busy={isLoading}>
      <form className="lab-panel lab-stack" onSubmit={event => {
        event.preventDefault()
        submit(draft)
      }}>
        <div className="lab-control">
          <label htmlFor="movie-title">Название фильма</label>
          <input id="movie-title" type="search" value={draft} placeholder="Например, Matrix"
            aria-invalid={Boolean(validation)}
            aria-describedby={validation ? 'movie-search-error' : undefined}
            onChange={event => {
              setDraft(event.target.value)
              setValidation('')
            }} />
          {validation && <p className="lab-error" id="movie-search-error" role="alert">{validation}</p>}
        </div>
        <div><button className="lab-button" disabled={isLoading}>Найти</button></div>
        {history.length > 0 && (
          <div className="lab-actions">
            <span className="lab-muted">Недавние запросы</span>
            {history.map(title => (
              <button key={title} className="lab-button lab-button-secondary" type="button"
                disabled={isLoading} onClick={() => submit(title)}>{title}</button>
            ))}
          </div>
        )}
      </form>
      {result.status === 'idle' && <p className="lab-notice" role="status">
        {hasOmdbKey ? 'Введите название, чтобы начать поиск.' : missingKeyMessage}
      </p>}
      {isLoading && <p className="lab-notice" role="status">Поиск фильмов…</p>}
      {result.status === 'error' && <p className="lab-notice lab-error" role="alert">{result.message}</p>}
      {result.status === 'success' && result.data.Search.length === 0 && (
        <p className="lab-notice" role="status">По этому запросу ничего не найдено.</p>
      )}
      {result.status === 'success' && result.data.Search.length > 0 && (
        <>
          <fieldset className="lab-panel lab-year-filters">
            <legend>Год выпуска на этой странице</legend>
            <div className="lab-fields">
              {[['from', 'Год от'], ['to', 'Год до']].map(([bound, label]) => (
                <div key={bound} className="lab-control">
                  <label htmlFor={`year-${bound}`}>{label}</label>
                  <input id={`year-${bound}`} type="number" min="0" value={years[bound]}
                    aria-invalid={Boolean(invalidYears)}
                    aria-describedby={invalidYears ? 'movie-year-error' : undefined}
                    onChange={event => setYears(current => ({ ...current, [bound]: event.target.value }))} />
                </div>
              ))}
            </div>
            {invalidYears && <p id="movie-year-error" className="lab-error" role="alert">Год «от» должен быть не больше года «до».</p>}
          </fieldset>
          {!invalidYears && (filtered.length > 0
            ? <div className="lab-grid">{filtered.map(movie => (
              <MovieCard key={movie.imdbID} movie={movie} linkToDetails={linkToDetails} />
            ))}</div>
            : <p className="lab-notice" role="status">На этой странице нет фильмов за выбранные годы.</p>)}
        </>
      )}
      {result.status === 'success' && (lastPage > 1 || page > 1) && (
        <nav className="lab-actions" aria-label="Страницы результатов">
          <button className="lab-button lab-button-secondary" disabled={page <= 1}
            onClick={() => onSearch(query, page - 1)}>Предыдущая страница</button>
          <span>Страница {page} из {lastPage}</span>
          <button className="lab-button lab-button-secondary" disabled={page >= lastPage}
            onClick={() => onSearch(query, page + 1)}>Следующая страница</button>
        </nav>
      )}
    </section>
  )
}
