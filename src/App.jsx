import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { AddTodoForm } from './components/AddTodoForm'
import styles from './App.module.css'
import { TodoItem } from './components/TodoItem'
import { fetchTodos, toggleSort } from './store/actions'

export const App = () => {
  const todos = useSelector(state => state.todos.todos)
  const isLoading = useSelector(state => state.todos.isLoading)
  const isError = useSelector(state => state.todos.isError)
  const searchQuery = useSelector(state => state.ui.searchQuery)
  const sorting = useSelector(state => state.ui.sorting)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchTodos())
  }, [dispatch])

  const filteredTodos = todos.filter(todo =>
    todo.text.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  if (sorting) {
    filteredTodos.sort((a, b) => a.text.localeCompare(b.text))
  }

  if (isError) {
    return <h1>{isError}</h1>
  }

  if (isLoading) {
    return <h1>Loading...</h1>
  }

  return (
    <div className={styles.app}>
      <h1>Список дел</h1>
      <AddTodoForm />
      <input
        className={styles.search}
        type="text"
        placeholder="Поиск дел..."
        value={searchQuery}
        onChange={e => dispatch(setSearch(e.target.value))}
      />
      <button className={styles.sortButton} onClick={() => dispatch(toggleSort())}>
        {sorting ? 'Отменить сортировку' : 'Отсортировать А-Я'}
      </button>
      <ul>
        {filteredTodos.map(todo => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  )
}

