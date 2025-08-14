import { AddTodoForm } from './components/AddTodoForm'
import styles from './App.module.css'
import { TodoItem } from './components/TodoItem'
import { TodoContext } from './context/TodoContext'
import { useContext } from 'react'

export const App = () => {
  const { todos, searchTodo, sortingTodo, debouncedSearch, setSortingTodo } =
    useContext(TodoContext)

  return (
    <div className={styles.app}>
      <h1>Список дел</h1>
      <AddTodoForm />

      <input
        className={styles.search}
        type="text"
        placeholder="Поиск дел..."
        value={searchTodo}
        onChange={e => debouncedSearch(e.target.value)}
      />
      <button className={styles.sortButton} onClick={() => setSortingTodo(!sortingTodo)}>
        {sortingTodo ? 'Отменить сортировку' : 'Отсортировать А-Я'}
      </button>
      <ul>
        {todos.map(todo => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  )
}

