import { useState } from 'react'

export default function MoviePoster({ movie }) {
  const [failedUrl, setFailedUrl] = useState(null)
  const url = movie.Poster
  if (!url || url === 'N/A' || url === failedUrl) {
    return <div className="lab-poster lab-poster-empty">Постер отсутствует</div>
  }
  return <img className="lab-poster" src={url} alt={`Постер фильма «${movie.Title}»`}
    loading="lazy" onError={() => setFailedUrl(url)} />
}
