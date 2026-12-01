# Лабораторные работы по веб-программированию

- №1 — блог DevBlog, `/lab-1`
- №2 — CSS Grid, `/lab-2`
- №3 — обратная связь, `/lab-3`
- №4 — калькулятор скидок, `/lab-4`
- №5 — каталог товаров, `/catalog`
- №6 — поиск фильмов, `/lab-6`
- №7 — [самостоятельное приложение «Поиск фильмов»](lab-7/README.md)
- №8 — [самостоятельное приложение «Список задач»](lab-8/README.md)

## Запуск работ №1–6

```powershell
npm ci
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm run dev
```

Откройте адрес, который покажет Vite. Для №6 добавьте активированный [ключ OMDb](https://www.omdbapi.com/apikey.aspx) в локальный файл `.env.local` и перезапустите Vite.

```dotenv
VITE_OMDB_API_KEY=ваш_ключ
```
