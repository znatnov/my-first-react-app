import { NavLink } from 'react-router-dom'

const links = [
  ['/', 'Подборка фильмов'],
  ['/lab-1', '№1 Блог'],
  ['/lab-2', '№2 CSS Grid'],
  ['/lab-3', '№3 Обратная связь'],
  ['/lab-4', '№4 Калькулятор'],
  ['/catalog', '№5 Каталог'],
  ['/lab-6', '№6 OMDb'],
  ['/search', '№7 Поиск'],
  ['/todos', '№8 Задачи'],
]

export default function Navbar() {
  return (
    <header className="lab-navbar">
      <div className="lab-navbar-inner">
        <p className="lab-brand">Веб-программирование</p>
        <nav className="lab-actions" aria-label="Лабораторные работы">
          {links.map(([path, label]) => <NavLink key={path} to={path} end>{label}</NavLink>)}
        </nav>
      </div>
    </header>
  )
}
