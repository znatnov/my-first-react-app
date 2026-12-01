import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="lab-navbar">
      <nav className="lab-navbar-inner lab-actions" aria-label="Навигация по фильмам">
        <NavLink to="/" end>Подборка фильмов</NavLink>
        <NavLink to="/search">Поиск фильмов</NavLink>
      </nav>
    </header>
  )
}
