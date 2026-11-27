import styles from './Nav.module.css'

export function Nav() {
  return (
    <nav aria-label="Навигация по блогу">
      <ul className={styles.list}>
        <li><a href="#articles">Статьи</a></li>
        <li><a href="#about">О блоге</a></li>
      </ul>
    </nav>
  )
}
