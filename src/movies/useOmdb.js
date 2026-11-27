import { useEffect, useState } from 'react'
import { getOmdb, hasOmdbKey, missingKeyMessage } from './omdb.js'

export default function useOmdb(params, revision = 0) {
  const queryString = params ? new URLSearchParams(params).toString() : ''
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (!queryString || !hasOmdbKey) return
    const controller = new AbortController()

    getOmdb(queryString, controller.signal).then(data => {
      if (!controller.signal.aborted) setResult({ queryString, revision, status: 'success', data })
    }).catch(error => {
      if (!controller.signal.aborted) {
        const message = error instanceof TypeError ? 'Не удалось связаться с OMDb. Проверьте подключение.' : error.message
        setResult({ queryString, revision, status: 'error', message })
      }
    })

    return () => controller.abort()
  }, [queryString, revision])

  if (!queryString) return { status: 'idle' }
  if (!hasOmdbKey) return { status: 'error', message: missingKeyMessage }
  if (result?.queryString === queryString && result.revision === revision) return result
  return { status: 'loading' }
}
