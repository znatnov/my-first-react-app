import { useId, useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const inputId = useId()
  const [draft, setDraft] = useState(null)
  const [invalid, setInvalid] = useState(false)

  function closeEditor() {
    setDraft(null)
    setInvalid(false)
  }

  function save(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) {
      setInvalid(true)
      return
    }
    onEdit(todo.id, text)
    closeEditor()
  }

  return (
    <li className="lab-panel lab-todo-item">
      <div className="lab-todo-text">
        <input type="checkbox" aria-label={todo.text} checked={todo.completed} onChange={() => onToggle(todo.id)} />
        <span className={todo.completed ? 'lab-todo-completed' : undefined}
          onDoubleClick={() => setDraft(todo.text)}>{todo.text}</span>
      </div>

      {draft !== null ? (
        <form className="lab-stack lab-todo-editor" onSubmit={save} onKeyDown={event => {
          if (event.key === 'Escape') closeEditor()
        }}>
          <div className="lab-control">
            <label htmlFor={inputId}>Текст задачи</label>
            <input id={inputId} autoFocus value={draft} aria-invalid={invalid}
              aria-describedby={invalid ? `${inputId}-error` : undefined}
              onChange={event => {
                setDraft(event.target.value)
                setInvalid(false)
              }} />
            {invalid && <p className="lab-error" id={`${inputId}-error`} role="alert">Введите текст задачи.</p>}
          </div>
          <div className="lab-actions">
            <button className="lab-button">Сохранить</button>
            <button className="lab-button lab-button-secondary" type="button" onClick={closeEditor}>Отмена</button>
          </div>
        </form>
      ) : (
        <div className="lab-actions">
          <button className="lab-button lab-button-secondary" type="button"
            onClick={() => setDraft(todo.text)}>Изменить</button>
          <button className="lab-button lab-button-secondary" type="button"
            onClick={() => onDelete(todo.id)}>Удалить</button>
        </div>
      )}
    </li>
  )
}
