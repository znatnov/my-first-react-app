export const hasOmdbKey = Boolean(import.meta.env.VITE_OMDB_API_KEY?.trim())
export const missingKeyMessage = 'Укажите VITE_OMDB_API_KEY в файле .env.local и перезапустите Vite.'

const responses = new Map()

export async function getOmdb(queryString, signal) {
  const key = import.meta.env.VITE_OMDB_API_KEY?.trim()
  if (!key) throw new Error(missingKeyMessage)
  if (responses.has(queryString)) return responses.get(queryString)

  const params = new URLSearchParams(queryString)
  params.set('apikey', key)
  const response = await fetch(`https://www.omdbapi.com/?${params}`, { signal })
  if (response.status === 401) throw new Error('OMDb отклонил запрос. Проверьте ключ API и его активацию.')
  if (response.status === 429) throw new Error('Достигнут лимит запросов к OMDb.')
  if (!response.ok) throw new Error(`OMDb вернул HTTP ${response.status}.`)

  const data = await response.json()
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
  responses.set(queryString, data)
  return data
}

export function searchParams(title, page) {
  return { s: title, type: 'movie', page: String(page) }
}
