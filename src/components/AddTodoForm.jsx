import { useDispatch } from 'react-redux'
import styles from './AddTodoForm.module.css'
import { useState } from 'react'
import { createTodo } from '../store/actions'

export const AddTodoForm = () => {
  const dispatch = useDispatch()
  const [data, setData] = useState('')

  const handleAddTodo = async () => {
    dispatch(createTodo({ text: data }))
  }

  return (
    <form onSubmit={handleAddTodo} className={styles.form}>
      <input
        className={styles.input}
        type="text"
        name="text"
        value={data}
        onChange={e => setData(e.target.value)}
        placeholder="Введите новое дело"
      />
      <button className={styles.button} type="submit">
        Добавить
      </button>
    </form>
  )
}
