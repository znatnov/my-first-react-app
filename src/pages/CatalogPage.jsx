import ProductList from '../components/catalog/ProductList.jsx'

export default function CatalogPage() {
  return (
    <main className="lab-page lab-stack">
      <div><h1>Каталог товаров</h1><p className="lab-muted">Товары из Fake Store API</p></div>
      <ProductList />
    </main>
  )
}
