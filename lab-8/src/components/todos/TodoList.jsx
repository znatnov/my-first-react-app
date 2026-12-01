import TodoItem from './TodoItem.jsx'

const emptyMessages = {
  all: 'Задач пока нет.',
  active: 'Активных задач нет.',
  completed: 'Выполненных задач нет.',
}

export default function TodoList({ todos, filter, onToggle, onDelete, onEdit }) {
  if (todos.length === 0) return <p className="lab-notice" role="status">{emptyMessages[filter]}</p>

  return (
    <ul className="lab-stack lab-todo-list" aria-label="Список задач">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </ul>
  )
}
