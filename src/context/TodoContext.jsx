import { createContext, useEffect, useState } from 'react'
import { debounce } from 'lodash'

export const TodoContext = createContext()

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState('')
  const [searchTodo, setSearchTodo] = useState('')
  const [sortingTodo, setSortingTodo] = useState(false)

  const debouncedSearch = debounce(searchText => {
    setSearchTodo(searchText)
  }, 200)

  useEffect(() => {
    fetch('http://localhost:3001/todos')
      .then(response => response.json())
      .then(data => setTodos(data))
  }, [])

  const handleAddTodo = e => {
    e.preventDefault()
    if (!newTodo) return

    fetch('http://localhost:3001/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: newTodo, completed: false }),
    })
      .then(response => response.json())
      .then(data => {
        setTodos([...todos, data])
      })
      .finally(() => setNewTodo(''))
  }

  const handleDelete = id => {
    fetch(`http://localhost:3001/todos/${id}`, {
      method: 'DELETE',
    }).then(() => {
      setTodos(todos.filter(todo => todo.id !== id))
    })
  }

  const handleEdit = (id, newText) => {
    fetch(`http://localhost:3001/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: newText }),
    })
      .then(response => response.json())
      .then(updatedTodo => {
        setTodos(todos.map(todo => (todo.id === id ? updatedTodo : todo)))
      })
  }

  let filteredTodos = searchTodo
    ? todos.filter(todo => todo.text.toLowerCase().includes(searchTodo.toLowerCase()))
    : [...todos]

  if (sortingTodo) {
    filteredTodos.sort((a, b) => a.text.localeCompare(b.text))
  }

  return (
    <TodoContext.Provider
      value={{
        todos: filteredTodos,
        newTodo,
        searchTodo,
        sortingTodo,
        setNewTodo,
        handleAddTodo,
        handleDelete,
        handleEdit,
        debouncedSearch,
        setSortingTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  )
}
