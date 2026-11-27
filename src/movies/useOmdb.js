import { useEffect, useMemo, useState } from 'react'
import { hasOmdbKey, missingKeyMessage, subscribeOmdb } from './omdb.js'

export default function useOmdb(params, revision = 0) {
  const queryString = params ? new URLSearchParams(params).toString() : ''
  const request = useMemo(() => ({ queryString, revision }), [queryString, revision])
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (!request.queryString || !hasOmdbKey) return
    const { promise, release } = subscribeOmdb(request.queryString)
    let active = true

    promise.then(data => {
      if (active) setResult({ request, status: 'success', data })
    }).catch(error => {
      if (active) {
        const message = error instanceof TypeError ? 'Не удалось связаться с OMDb. Проверьте подключение.' : error.message
        setResult({ request, status: 'error', message })
      }
    })

    return () => {
      active = false
      release()
    }
  }, [request])

  if (!queryString) return { status: 'idle' }
  if (!hasOmdbKey) return { status: 'error', message: missingKeyMessage }
  if (result?.request === request) return result
  return { status: 'loading' }
}
