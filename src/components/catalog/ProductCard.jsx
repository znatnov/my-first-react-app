import { useState } from 'react'

const currency = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'USD' })
const placeholder = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><rect x="12" y="16" width="48" height="40" rx="5" fill="none" stroke="#899bad" stroke-width="3"/><circle cx="25" cy="29" r="4" fill="#899bad"/><path d="m13 49 14-12 9 8 10-13 13 15" fill="none" stroke="#899bad" stroke-width="3"/></svg>',
)

export default function ProductCard({ product, categoryLabel }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="lab-card">
      <div className="lab-product-image">
        {product.image && !imageFailed
          ? <img src={product.image} alt="" loading="lazy" onError={() => setImageFailed(true)} />
          : <img src={placeholder} alt="Нет изображения" />}
      </div>
      <div className="lab-card-body">
        <p className="lab-muted">{categoryLabel}</p>
        <h2>{product.title}</h2>
        <p className="lab-price">{currency.format(product.price)}</p>
      </div>
    </article>
  )
}
