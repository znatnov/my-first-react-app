# Лабораторная №7. Поиск фильмов

Запуск из папки `lab-7`.

```powershell
npm ci
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm run dev
```

Укажите активированный [ключ OMDb](https://www.omdbapi.com/apikey.aspx) в `.env.local` и перезапустите Vite.

```dotenv
VITE_OMDB_API_KEY=ваш_ключ
```

Маршруты: `/` — подборка Marvel, `/search?q=Matrix` — поиск, `/movie/:id` — сведения о фильме.

Проверка и сборка: `npm run lint` и `npm run build`.
