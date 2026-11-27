const filters = [
  ['all', 'Все'],
  ['active', 'Активные'],
  ['completed', 'Выполненные'],
]

export default function TodoFilters({ value, onChange }) {
  return (
    <div className="lab-actions" role="group" aria-label="Фильтры задач">
      {filters.map(([filter, label]) => (
        <button key={filter} type="button" className="lab-button lab-button-secondary"
          aria-pressed={filter === value} onClick={() => onChange(filter)}>{label}</button>
      ))}
    </div>
  )
}
