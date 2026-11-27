import { useEffect, useState } from 'react'
import TodoForm from '../components/todos/TodoForm.jsx'
import TodoFilters from '../components/todos/TodoFilters.jsx'
import TodoList from '../components/todos/TodoList.jsx'

const storageKey = 'web-labs:todos'

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(saved)
      ? saved.filter(todo => todo && (typeof todo.id === 'string' || typeof todo.id === 'number')
        && typeof todo.text === 'string' && typeof todo.completed === 'boolean')
      : []
  } catch {
    return []
  }
}

export default function TodoPage() {
  const [todos, setTodos] = useState(loadTodos)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(todos))
    } catch {
      // Если хранилище недоступно, задачи остаются в памяти до перезагрузки.
    }
  }, [todos])

  const activeCount = todos.filter(todo => !todo.completed).length
  const shown = todos.filter(todo => filter === 'all' || todo.completed === (filter === 'completed'))

  function addTodo(text) {
    const todo = { id: crypto.randomUUID(), text, completed: false }
    setTodos(current => [...current, todo])
  }

  function toggleTodo(id) {
    setTodos(current => current.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  }

  function deleteTodo(id) {
    setTodos(current => current.filter(todo => todo.id !== id))
  }

  function editTodo(id, text) {
    setTodos(current => current.map(todo => todo.id === id ? { ...todo, text } : todo))
  }

  return (
    <main className="lab-page lab-stack lab-todo-page">
      <h1>Список задач</h1>
      <TodoForm onAdd={addTodo} />
      <TodoFilters value={filter} onChange={setFilter} />
      <TodoList todos={shown} filter={filter} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} />
      <div className="lab-todo-summary">
        <p className="lab-muted" role="status">Активных задач: {activeCount}</p>
        <button className="lab-button lab-button-secondary" type="button"
          disabled={activeCount === todos.length}
          onClick={() => setTodos(current => current.filter(todo => !todo.completed))}>Очистить выполненные</button>
      </div>
    </main>
  )
}
