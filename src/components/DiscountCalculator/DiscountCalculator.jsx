import { useId, useRef, useState } from 'react'
import './DiscountCalculator.css'

const categories = {
  electronics: { label: 'Электроника', discount: 5 },
  clothing: { label: 'Одежда', discount: 15 },
  groceries: { label: 'Продукты', discount: 10 },
  books: { label: 'Книги', discount: 20 },
  other: { label: 'Другое', discount: 0 },
}

const vatRate = 22
const promoRate = 10
const money = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' })

function emptyProduct(id) {
  return { id, price: '', category: 'electronics' }
}

function readPrice(price) {
  const value = price.trim()
  if (!/^(?:\d+(?:[.,]\d{0,2})?|[.,]\d{1,2})$/.test(value)) return null
  const cents = Math.round(Number(value.replace(',', '.')) * 100)
  return cents > 0 && Number.isSafeInteger(cents) ? cents : null
}

function formatPrice(cents) {
  return money.format(cents / 100)
}

function formatDiscount(cents) {
  return formatPrice(-cents || 0)
}

function ProductFields({ product, index, error, canRemove, onChange, onRemove }) {
  const id = useId()

  return (
    <fieldset className="calculator-product">
      <legend>Товар {index + 1}</legend>
      <div className="field">
        <label className="field__label" htmlFor={id + '-price'}>Цена товара</label>
        <input id={id + '-price'} type="text" inputMode="decimal" placeholder="Например, 1000"
          className={'field__input' + (error ? ' field__input--error' : '')}
          value={product.price} onChange={event => onChange(product.id, 'price', event.target.value)}
          aria-invalid={Boolean(error)} aria-describedby={error ? id + '-error' : undefined} />
        {error && <span id={id + '-error'} className="field__error" role="alert">{error}</span>}
      </div>
      <div className="field">
        <label className="field__label" htmlFor={id + '-category'}>Категория товара</label>
        <select id={id + '-category'} className="field__input field__select" value={product.category}
          onChange={event => onChange(product.id, 'category', event.target.value)}>
          {Object.entries(categories).map(([key, { label, discount }]) => (
            <option key={key} value={key}>{label} — скидка {discount}%</option>
          ))}
        </select>
      </div>
      <button type="button" className="btn btn--secondary" disabled={!canRemove}
        aria-label={'Удалить товар ' + (index + 1)} onClick={() => onRemove(product.id)}>Удалить</button>
    </fieldset>
  )
}

function CalculationResult({ result }) {
  const rows = [
    ['Исходная цена', formatPrice(result.subtotal)],
    [result.customEnabled ? 'Ручная скидка (' + result.customRate + '%)' : 'Скидка по категориям',
      formatDiscount(result.discount)],
  ]

  if (result.promoApplied) rows.push(['Промокод WELCOME10 (10%)', formatDiscount(result.promoDiscount)])
  rows.push(['Цена после скидок', formatPrice(result.discounted)])
  rows.push([result.withVat ? 'НДС (22%)' : 'Без НДС', formatPrice(result.vat)])

  return (
    <section className="results" aria-labelledby="calc-result">
      <h3 id="calc-result" className="results__title">Результат расчёта</h3>
      <ul className="calculator-breakdown" aria-label="Скидки по товарам">
        {result.items.map((item, index) => (
          <li key={item.id}>
            Товар {index + 1} · {item.category} · скидка {item.rate}% · {formatPrice(item.price - item.discount)}
          </li>
        ))}
      </ul>
      <table className="results__table" aria-labelledby="calc-result">
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}><th scope="row">{label}</th><td className="results__value">{value}</td></tr>
          ))}
          <tr className="results__row--total">
            <th scope="row">Итого к оплате</th><td className="results__value">{formatPrice(result.total)}</td>
          </tr>
        </tbody>
      </table>
    </section>
  )
}

export default function DiscountCalculator() {
  const nextId = useRef(1)
  const [products, setProducts] = useState(() => [emptyProduct(0)])
  const [promo, setPromo] = useState('')
  const [customEnabled, setCustomEnabled] = useState(false)
  const [customRate, setCustomRate] = useState(0)
  const [withVat, setWithVat] = useState(true)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])

  function updateProduct(id, field, value) {
    setProducts(current => current.map(product => product.id === id ? { ...product, [field]: value } : product))
    if (field === 'price') setErrors(current => ({ ...current, [id]: undefined, total: undefined }))
    setResult(null)
  }

  function addProduct() {
    const product = emptyProduct(nextId.current++)
    setProducts(current => [...current, product])
    setResult(null)
  }

  function removeProduct(id) {
    setProducts(current => current.length > 1 ? current.filter(product => product.id !== id) : current)
    setErrors(current => ({ ...current, [id]: undefined, total: undefined }))
    setResult(null)
  }

  function calculate(event) {
    event.preventDefault()
    const issues = {}
    const code = promo.trim().toUpperCase()
    const promoApplied = code === 'WELCOME10'
    if (code && !promoApplied) issues.promo = 'Промокод недействителен.'

    const items = products.map(product => {
      const price = readPrice(product.price)
      if (price === null) {
        issues[product.id] = product.price.trim()
          ? 'Введите положительную цену с точностью до двух знаков после запятой.'
          : 'Введите цену товара.'
      }
      const { label, discount } = categories[product.category]
      const rate = customEnabled ? customRate : discount
      return { id: product.id, price, category: label, rate, discount: Math.round(price * rate / 100) }
    })

    if (Object.keys(issues).length > 0) {
      setErrors(issues)
      setResult(null)
      return
    }

    const subtotal = items.reduce((sum, item) => sum + item.price, 0)
    const discount = items.reduce((sum, item) => sum + item.discount, 0)
    const afterBase = subtotal - discount
    const promoDiscount = promoApplied ? Math.round(afterBase * promoRate / 100) : 0
    const discounted = afterBase - promoDiscount
    const vat = withVat ? Math.round(discounted * vatRate / 100) : 0
    const total = discounted + vat
    if (!Number.isSafeInteger(subtotal) || !Number.isSafeInteger(total)) {
      setErrors({ total: 'Общая сумма слишком велика для расчёта.' })
      setResult(null)
      return
    }

    const calculation = { items, subtotal, discount, promoApplied, promoDiscount, discounted, withVat, vat,
      total, customEnabled, customRate }
    const record = { id: nextId.current++, count: items.length, subtotal, total }
    setErrors({})
    setResult(calculation)
    setHistory(current => [record, ...current].slice(0, 5))
  }

  function reset(event) {
    event.preventDefault()
    setProducts([emptyProduct(0)])
    setPromo('')
    setCustomEnabled(false)
    setCustomRate(0)
    setWithVat(true)
    setErrors({})
    setResult(null)
  }

  return (
    <section className="calculator-wrapper" aria-labelledby="calculator-title">
      <h2 className="calculator-title" id="calculator-title">Калькулятор скидок</h2>

      <form className="calculator-form" onSubmit={calculate} onReset={reset}>
        <div className="calculator-products">
          {products.map((product, index) => (
            <ProductFields key={product.id} product={product} index={index} error={errors[product.id]}
              canRemove={products.length > 1} onChange={updateProduct} onRemove={removeProduct} />
          ))}
          <button type="button" className="btn btn--secondary" onClick={addProduct}>Добавить товар</button>
        </div>

        <div className="field">
          <label htmlFor="calc-promo" className="field__label">Промокод</label>
          <input id="calc-promo" className={'field__input' + (errors.promo ? ' field__input--error' : '')}
            value={promo} placeholder="WELCOME10" autoComplete="off"
            aria-invalid={Boolean(errors.promo)} aria-describedby={errors.promo ? 'calc-promo-error' : undefined}
            onChange={event => {
              setPromo(event.target.value)
              setErrors(current => ({ ...current, promo: undefined }))
              setResult(null)
            }} />
          {errors.promo && <span id="calc-promo-error" className="field__error" role="alert">{errors.promo}</span>}
        </div>

        <div className="field">
          <label className="calculator-option">
            <input type="checkbox" checked={customEnabled} onChange={event => {
              setCustomEnabled(event.target.checked)
              setResult(null)
            }} />
            Заменить скидки категорий ручной скидкой
          </label>
          {customEnabled && (
            <>
              <label htmlFor="calc-rate" className="field__label">Ручная скидка · {customRate}%</label>
              <input id="calc-rate" type="range" min="0" max="50" value={customRate}
                onChange={event => {
                  setCustomRate(Number(event.target.value))
                  setResult(null)
                }} />
            </>
          )}
        </div>

        <label className="calculator-option">
          <input type="checkbox" checked={withVat} onChange={event => {
            setWithVat(event.target.checked)
            setResult(null)
          }} />
          Начислить НДС (22%)
        </label>

        <div className="actions">
          <button className="btn btn--primary">Рассчитать</button>
          <button type="reset" className="btn btn--secondary">Сбросить</button>
        </div>
        {errors.total && <p className="field__error" role="alert">{errors.total}</p>}
      </form>

      {result && <CalculationResult result={result} />}
      {history.length > 0 && (
        <section className="results" aria-labelledby="calc-history">
          <h3 className="results__title" id="calc-history">Последние 5 расчётов</h3>
          <ol className="calculator-history">
            {history.map(record => (
              <li key={record.id}>Товаров: {record.count} · {formatPrice(record.subtotal)} → {formatPrice(record.total)}</li>
            ))}
          </ol>
        </section>
      )}
    </section>
  )
}
