import { useLocation, useNavigate, useParams } from 'react-router-dom'
import MoviePoster from '../components/movies/MoviePoster.jsx'
import useOmdb from '../movies/useOmdb.js'

const fields = [
  ['Year', 'Год выпуска'],
  ['Genre', 'Жанр'],
  ['Runtime', 'Длительность'],
  ['Director', 'Режиссёр'],
  ['Actors', 'В ролях'],
  ['imdbRating', 'Рейтинг IMDb'],
]

export default function MovieDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const validId = /^tt\d{7,}$/.test(id)
  const result = useOmdb(validId ? { i: id, plot: 'full' } : null)
  const preview = location.state?.movie
  const movie = result.data ?? (preview?.imdbID === id ? preview : null)

  return (
    <main className="lab-page lab-stack">
      <div><button className="lab-button lab-button-secondary" onClick={() => {
        if (preview?.imdbID === id && location.state?.fromApp) navigate(-1)
        else navigate('/search')
      }}>← Назад</button></div>
      <h1>{movie?.Title ?? 'О фильме'}</h1>
      {!validId && <p className="lab-notice lab-error" role="alert">Некорректный IMDb ID.</p>}
      {result.status === 'loading' && <p className="lab-notice lab-loading" role="status">Загрузка сведений о фильме…</p>}
      {result.status === 'error' && <p className="lab-notice lab-error" role="alert">{result.message}</p>}
      {movie && (
        <section className="lab-panel lab-details" aria-label="Сведения о фильме">
          <MoviePoster movie={movie} />
          <div className="lab-stack">
            <dl className="lab-metadata">
              {fields.map(([name, label]) => movie[name] && movie[name] !== 'N/A' && (
                <div key={name}><dt>{label}</dt><dd>{movie[name]}</dd></div>
              ))}
            </dl>
            {result.status === 'success' && (
              <div>
                <h2>Сюжет</h2>
                <p>{movie.Plot && movie.Plot !== 'N/A' ? movie.Plot : 'Описание отсутствует.'}</p>
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  )
}
