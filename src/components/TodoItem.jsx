import { useState, useContext} from 'react'
import styles from './TodoItem.module.css'
import { TodoContext } from '../context/TodoContext'

export const TodoItem = ({ todo = {} }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editedText, setEditedText] = useState(todo.text || '')

  const { handleEdit, handleDelete } = useContext(TodoContext)

  const handleSave = () => {
    handleEdit(todo.id, editedText)
    setIsEditing(false)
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
