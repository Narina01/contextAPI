import { useContext } from 'react'
import styles from './AddTodoForm.module.css'
import { TodoContext } from '../context/TodoContext'

export const AddTodoForm = () => {
  const { newTodo, setNewTodo, handleAddTodo } = useContext(TodoContext)

  return (
    <form onSubmit={handleAddTodo} className={styles.form}>
      <input
        className={styles.input}
        type="text"
        name="new-todo"
        value={newTodo}
        onChange={e => setNewTodo(e.target.value)}
        placeholder="Введите новое дело"
      />
      <button className={styles.button} type="submit">
        Добавить
      </button>
    </form>
  )
}
