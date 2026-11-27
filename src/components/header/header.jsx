import { Nav } from '../Nav/Nav.jsx'
import styles from './header.module.css'

export function Header({ articlesCount }) {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div>
          <h1 className={styles.title}>DevBlog</h1>
          <p>Статей: {articlesCount}</p>
        </div>
        <Nav />
      </div>
    </header>
  )
}
