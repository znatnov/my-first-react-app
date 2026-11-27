import useOmdb from '../../movies/useOmdb.js'
import MoviePoster from './MoviePoster.jsx'

export default function MovieCard({ movie }) {
  const details = useOmdb({ i: movie.imdbID, plot: 'short' })
  const plot = details.data?.Plot
  const poster = <MoviePoster movie={movie} />
  const title = movie.Title

  return (
    <article className="lab-card">
      {poster}
      <div className="lab-card-body">
        <h2>{title}</h2>
        <p className="lab-muted">{movie.Year}</p>
        {details.status === 'loading' && <p className="lab-muted" role="status">Загрузка описания…</p>}
        {details.status === 'error' && <p className="lab-muted">Не удалось загрузить описание.</p>}
        {details.status === 'success' && <p>{plot && plot !== 'N/A' ? plot : 'Описание отсутствует.'}</p>}
      </div>
    </article>
  )
}
