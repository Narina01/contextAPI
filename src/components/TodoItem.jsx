import { useState } from 'react'
import styles from './TodoItem.module.css'
import { useDispatch } from 'react-redux'
import { removeTodo, updateTodo } from '../store/actions'

export const TodoItem = ({ todo }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editedText, setEditedText] = useState(todo.text || '')
  const dispatch = useDispatch()

  const handleSave = () => {
    dispatch(updateTodo(todo.id, editedText))
    setIsEditing(false)
  }

  const handleDelete = () => {
    dispatch(removeTodo(todo.id))
  }

  return (
    <li className={styles.li}>
      {isEditing ? (
        <>
          <input
            type="text"
            value={editedText}
            onChange={e => setEditedText(e.target.value)}
          />
          <button className={styles.button} onClick={handleSave}>
            Сохранить
          </button>
        </>
      ) : (
        <>
          <span>{todo.text}</span>
          <button className={styles.editing} onClick={() => setIsEditing(true)}>
            Редактировать
          </button>
          <button className={styles.delete} onClick={() => handleDelete(todo.id)}>
            Удалить
          </button>
        </>
      )}
    </li>
  )
}
