import { useState } from 'react'
import { Header } from '../components/header/header.jsx'
import { ArticleList } from '../components/ArticleList/ArticleList.jsx'
import { Search } from '../components/Search/Search.jsx'
import { AddArticleForm } from '../components/AddArticleForm/AddArticleForm.jsx'
import FeedbackForm from '../components/FeedbackForm/FeedbackForm.jsx'
import { articles as initialArticles } from '../data/articles.js'

export default function DevBlogPage({ lab }) {
  const [articles, setArticles] = useState(initialArticles)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState('')
  const tags = [...new Set(articles.map(article => article.tag).filter(Boolean))]
  const query = searchQuery.toLowerCase()
  const shown = articles.filter(article =>
    (!selectedTag || article.tag === selectedTag) &&
    (article.title.toLowerCase().includes(query) || article.excerpt.toLowerCase().includes(query)))
  const isGrid = lab === 2

  return (
    <div className={isGrid ? 'lab2-layout' : 'legacy-blog'}>
      <div className="legacy-blog-header"><Header articlesCount={articles.length} /></div>

      <main className="legacy-blog-content">
        <section id="about" className="lab-panel">
          <h2>Добро пожаловать в блог!</h2>
          <p>Используйте поиск и фильтры ниже для навигации по статьям.</p>
        </section>
        <Search searchQuery={searchQuery} onSearchChange={setSearchQuery}
          selectedTag={selectedTag} onTagChange={setSelectedTag} tags={tags} />
        <AddArticleForm onAddArticle={article => setArticles(current => [article, ...current])} />
        <ArticleList articles={shown} />
        {lab === 3 && (
          <section className="legacy-feedback">
            <h2>Обратная связь</h2>
            <FeedbackForm />
          </section>
        )}
      </main>

      {isGrid && (
        <>
          <aside className="lab-panel legacy-blog-sidebar">
            <nav aria-label="Разделы блога">
              <a href="#about">О блоге</a>
              <a href="#articles">Статьи</a>
            </nav>
          </aside>
          <footer className="legacy-blog-footer">© {new Date().getFullYear()} DevBlog</footer>
        </>
      )}
    </div>
  )
}
