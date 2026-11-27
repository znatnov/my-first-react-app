import { lazy, Suspense } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import './labs.css'

const HomePage = lazy(() => import('./pages/HomePage.jsx'))
const SearchPage = lazy(() => import('./pages/SearchPage.jsx'))
const MovieDetailsPage = lazy(() => import('./pages/MovieDetailsPage.jsx'))
const MovieSearchLab = lazy(() => import('./pages/MovieSearchLab.jsx'))
const CatalogPage = lazy(() => import('./pages/CatalogPage.jsx'))
const TodoPage = lazy(() => import('./pages/TodoPage.jsx'))
const DevBlogPage = lazy(() => import('./pages/DevBlogPage.jsx'))
const DiscountCalculator = lazy(() => import('./components/DiscountCalculator/DiscountCalculator.jsx'))

function NotFoundPage() {
  return (
    <main className="lab-page lab-stack">
      <h1>Страница не найдена</h1>
      <p>Проверьте адрес или выберите лабораторную работу в меню.</p>
      <p><Link to="/">На главную</Link></p>
    </main>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const movieRoute = ['/', '/lab-6', '/search'].includes(pathname) || pathname.startsWith('/movie/')

  return (
    <>
      <Navbar />
      <Suspense fallback={
        <main className="lab-page">
          <p className={movieRoute ? 'lab-notice lab-loading' : 'lab-notice'} role="status">Загрузка страницы…</p>
        </main>
      }>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/movie/:id" element={<MovieDetailsPage />} />
          <Route path="/lab-1" element={<DevBlogPage key={1} lab={1} />} />
          <Route path="/lab-2" element={<DevBlogPage key={2} lab={2} />} />
          <Route path="/lab-3" element={<DevBlogPage key={3} lab={3} />} />
          <Route path="/lab-4" element={<main className="lab-page"><DiscountCalculator /></main>} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/lab-6" element={<MovieSearchLab />} />
          <Route path="/todos" element={<TodoPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  )
}
