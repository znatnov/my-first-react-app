import { useEffect, useState } from 'react'
import Filters from './Filters.jsx'
import ProductCard from './ProductCard.jsx'
import { categoryLabels } from './categories.js'

export default function ProductList() {
  const [request, setRequest] = useState({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const [filters, setFilters] = useState({ categories: [] })
  const [selection, setSelection] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    async function loadProducts() {
      try {
        const response = await fetch('https://fakestoreapi.com/products', { signal: controller.signal })
        if (!response.ok) throw new Error(`Сервис вернул HTTP ${response.status}.`)
        const products = await response.json()
        if (!Array.isArray(products)) throw new Error('Сервис вернул данные в неожиданном формате.')
        if (!controller.signal.aborted) setRequest({ status: 'success', products })
      } catch (error) {
        if (!controller.signal.aborted) {
          const message = error instanceof TypeError ? 'Проверьте подключение к интернету.' : error.message
          setRequest({ status: 'error', message })
        }
      }
    }
    queueMicrotask(() => {
      if (!controller.signal.aborted) loadProducts()
    })
    return () => controller.abort()
  }, [attempt])

  useEffect(() => {
    if (request.status !== 'success') return
    const items = request.products.filter(product => (
      (filters.categories.length === 0 || filters.categories.includes(product.category))
      && product.price >= (filters.min ?? 0)
      && product.price <= (filters.max ?? Infinity)
    ))
    // eslint-disable-next-line react-hooks/set-state-in-effect -- По заданию каталог пересчитывает фильтры в отдельном useEffect.
    setSelection({ request, items })
  }, [request, filters])

  if (request.status === 'loading') return <p className="lab-notice lab-loading" role="status">Загрузка товаров…</p>
  if (request.status === 'error') {
    return (
      <div className="lab-notice lab-stack">
        <p className="lab-error" role="alert">Не удалось загрузить товары. {request.message}</p>
        <div><button className="lab-button" onClick={() => {
          setRequest({ status: 'loading' })
          setAttempt(current => current + 1)
        }}>Повторить</button></div>
      </div>
    )
  }

  const { products } = request
  const categories = [...new Set(products.map(product => product.category))]
  const ceiling = Math.max(1, Math.ceil(Math.max(...products.map(product => product.price), 0)))
  const shown = selection?.request === request ? selection.items : null

  return (
    <section className="lab-stack" aria-label="Товары и фильтры">
      <Filters categories={categories} ceiling={ceiling} onApply={setFilters} />
      <p className="lab-muted" role="status">
        {shown === null ? 'Применение фильтров…'
          : shown.length ? `Найдено товаров: ${shown.length} из ${products.length}` : 'Товары не найдены.'}
      </p>
      <div className="lab-grid">
        {shown?.map(product => (
          <ProductCard key={product.id} product={product}
            categoryLabel={categoryLabels[product.category] ?? product.category} />
        ))}
      </div>
    </section>
  )
}
