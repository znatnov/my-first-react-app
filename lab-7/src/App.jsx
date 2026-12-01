import { lazy, Suspense } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'

const HomePage = lazy(() => import('./pages/HomePage.jsx'))
const SearchPage = lazy(() => import('./pages/SearchPage.jsx'))
const MovieDetailsPage = lazy(() => import('./pages/MovieDetailsPage.jsx'))

function NotFoundPage() {
  return (
    <main className="lab-page lab-stack">
      <h1>Страница не найдена</h1>
      <p><Link to="/">На главную</Link></p>
    </main>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <Suspense fallback={
        <main className="lab-page">
          <p className="lab-notice lab-loading" role="status">Загрузка страницы…</p>
        </main>
      }>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/movie/:id" element={<MovieDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  )
}
