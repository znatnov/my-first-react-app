import { useState } from 'react'

const currency = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'USD' })

export default function ProductCard({ product, categoryLabel }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="lab-card">
      <div className="lab-product-image">
        {product.image && !imageFailed
          ? <img src={product.image} alt="" loading="lazy" onError={() => setImageFailed(true)} />
          : <span>Нет изображения</span>}
      </div>
      <div className="lab-card-body">
        <p className="lab-muted">{categoryLabel}</p>
        <h2>{product.title}</h2>
        <p className="lab-price">{currency.format(product.price)}</p>
      </div>
    </article>
  )
}
