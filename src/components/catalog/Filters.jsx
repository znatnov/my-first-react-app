import { useState } from 'react'
import { categoryLabels } from './categories.js'

export default function Filters({ categories, ceiling, onApply }) {
  const [selected, setSelected] = useState([])
  const [prices, setPrices] = useState({ min: '', max: '' })
  const [errors, setErrors] = useState({})

  function changePrice(bound, value) {
    setPrices(current => ({ ...current, [bound]: value }))
    setErrors(current => ({ ...current, [bound]: '' }))
  }

  function apply(event) {
    event.preventDefault()
    const min = prices.min === '' ? undefined : Number(prices.min)
    const max = prices.max === '' ? undefined : Number(prices.max)
    const nextErrors = {}
    const { elements } = event.currentTarget
    if (elements.namedItem('price-min').validity.badInput
      || (min !== undefined && (!Number.isFinite(min) || min < 0))) {
      nextErrors.min = 'Укажите неотрицательную цену.'
    }
    if (elements.namedItem('price-max').validity.badInput
      || (max !== undefined && (!Number.isFinite(max) || max < 0))) {
      nextErrors.max = 'Укажите неотрицательную цену.'
    }
    if (!nextErrors.min && !nextErrors.max && min !== undefined && max !== undefined && min > max) {
      nextErrors.min = 'Цена «от» должна быть меньше цены «до» или равна ей.'
      nextErrors.max = 'Проверьте верхнюю границу.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) onApply({ categories: selected, min, max })
  }

  function reset() {
    setSelected([])
    setPrices({ min: '', max: '' })
    setErrors({})
    onApply({ categories: [] })
  }

  return (
    <form className="lab-panel lab-stack" onSubmit={apply} noValidate>
      <fieldset className="lab-options">
        <legend>Категории</legend>
        {categories.map(category => (
          <label key={category}>
            <input type="checkbox" checked={selected.includes(category)} onChange={event => {
              const { checked } = event.target
              setSelected(current => checked
                ? [...current, category]
                : current.filter(item => item !== category))
            }} />
            {categoryLabels[category] ?? category}
          </label>
        ))}
      </fieldset>
      <div className="lab-fields">
        {[['min', 'Цена от', 0], ['max', 'Цена до', ceiling]].map(([bound, label, fallback]) => (
          <div className="lab-control" key={bound}>
            <label htmlFor={`price-${bound}`}>{label}, USD</label>
            <input id={`price-${bound}`} type="number" min="0" step="any"
              value={prices[bound]} placeholder={String(fallback)}
              aria-invalid={Boolean(errors[bound])}
              aria-describedby={errors[bound] ? `price-error-${bound}` : undefined}
              onChange={event => changePrice(bound, event.target.value)} />
            <input aria-label={`${label}, ползунок`} type="range" min="0" max={ceiling} step="0.01"
              value={prices[bound] === '' ? fallback : prices[bound]}
              onChange={event => changePrice(bound, event.target.value)} />
            {errors[bound] && <p className="lab-error" id={`price-error-${bound}`}>{errors[bound]}</p>}
          </div>
        ))}
      </div>
      <div className="lab-actions">
        <button className="lab-button">Применить фильтры</button>
        <button className="lab-button lab-button-secondary" type="button" onClick={reset}>Сбросить</button>
      </div>
    </form>
  )
}
