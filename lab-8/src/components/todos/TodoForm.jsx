import { useState } from 'react'

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('')
  const [invalid, setInvalid] = useState(false)

  function submit(event) {
    event.preventDefault()
    const value = text.trim()
    if (!value) {
      setInvalid(true)
      return
    }
    onAdd(value)
    setText('')
  }

  return (
    <form className="lab-panel lab-todo-input" onSubmit={submit}>
      <div className="lab-control">
        <label htmlFor="new-todo">Новая задача</label>
        <input id="new-todo" value={text} placeholder="Например, подготовиться к защите"
          aria-invalid={invalid} aria-describedby={invalid ? 'todo-add-error' : undefined}
          onChange={event => {
            setText(event.target.value)
            setInvalid(false)
          }} />
        {invalid && <p className="lab-error" id="todo-add-error" role="alert">Введите текст задачи.</p>}
      </div>
      <button className="lab-button">Добавить</button>
    </form>
  )
}
