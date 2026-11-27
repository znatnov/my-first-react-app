const key = import.meta.env.VITE_OMDB_API_KEY?.trim()
export const hasOmdbKey = Boolean(key)
export const missingKeyMessage = 'Укажите VITE_OMDB_API_KEY в файле .env.local и перезапустите Vite.'

const responses = new Map()
const pending = new Map()
const cacheLifetime = 5 * 60 * 1000
const cacheLimit = 100

export function subscribeOmdb(queryString) {
  const cached = responses.get(queryString)
  if (cached) {
    responses.delete(queryString)
    if (cached.expires > Date.now()) {
      responses.set(queryString, cached)
      return { promise: Promise.resolve(cached.data), release() {} }
    }
  }

  let entry = pending.get(queryString)
  if (!entry || entry.controller.signal.aborted) {
    const controller = new AbortController()
    const request = { controller, subscribers: 0 }
    request.promise = fetchOmdb(queryString, controller.signal).then(data => {
      controller.signal.throwIfAborted()
      responses.set(queryString, { data, expires: Date.now() + cacheLifetime })
      if (responses.size > cacheLimit) responses.delete(responses.keys().next().value)
      return data
    }).finally(() => {
      if (pending.get(queryString) === request) pending.delete(queryString)
    })
    pending.set(queryString, request)
    entry = request
  }

  entry.subscribers += 1
  return {
    promise: entry.promise,
    release() {
      entry.subscribers -= 1
      // StrictMode может заново подписаться до конца текущей задачи.
      queueMicrotask(() => {
        if (entry.subscribers === 0 && pending.get(queryString) === entry) entry.controller.abort()
      })
    },
  }
}

async function fetchOmdb(queryString, signal) {
  const params = new URLSearchParams(queryString)
  params.set('apikey', key)
  const response = await fetch(`https://www.omdbapi.com/?${params}`, { signal })
  if (response.status === 401) {
    const error = await response.json().catch(() => null)
    if (/request limit/i.test(error?.Error ?? '')) throw new Error('Достигнут лимит запросов к OMDb.')
    throw new Error('OMDb отклонил запрос. Проверьте ключ API и его активацию.')
  }
  if (response.status === 429) throw new Error('Достигнут лимит запросов к OMDb.')
  if (!response.ok) throw new Error(`OMDb вернул HTTP ${response.status}.`)

  const data = await response.json().catch(() => null)
  if (!data || typeof data !== 'object') throw new Error('OMDb вернул данные в неожиданном формате.')
  if (data.Response === 'False' || data.Error) {
    if (params.has('s') && /^movie not found!?$/i.test(data.Error ?? '')) return { Search: [], totalResults: '0' }
    if (/too many results/i.test(data.Error ?? '')) throw new Error('Слишком много результатов. Уточните название фильма.')
    if (/request limit/i.test(data.Error ?? '')) throw new Error('Достигнут лимит запросов к OMDb.')
    if (/api key/i.test(data.Error ?? '')) throw new Error('Проверьте ключ OMDb API и его активацию.')
    if (params.has('i') && /not found|incorrect imdb/i.test(data.Error ?? '')) {
      throw new Error('Фильм с таким IMDb ID не найден.')
    }
    throw new Error('OMDb не смог обработать запрос.')
  }

  if (params.has('s') ? !Array.isArray(data.Search) : !data.imdbID) {
    throw new Error('OMDb вернул данные в неожиданном формате.')
  }
  return data
}

export function searchParams(title, page) {
  return { s: title, type: 'movie', page: String(page) }
}
