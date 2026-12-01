import { lazy, Suspense } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import './labs.css'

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

  return (
    <>
      <Navbar />
      <Suspense fallback={
        <main className="lab-page">
          <p className={pathname === '/lab-6' ? 'lab-notice lab-loading' : 'lab-notice'} role="status">Загрузка страницы…</p>
        </main>
      }>
        <Routes>
          <Route path="/" element={<Navigate to="/lab-1" replace />} />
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
