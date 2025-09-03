export const setTodos = todos => ({
  type: 'SET_TODOS',
  payload: todos,
})
export const addTodoSuccess = todo => ({
  type: 'ADD_TODO_SUCCESS',
  payload: todo,
})
export const addTodoPending = () => ({
  type: 'ADD_TODO_PENDING',
})
export const addTodoError = error => ({
  type: 'ADD_TODO_ERROR',
  payload: error,
})

export const deleteTodoSuccess = id => ({
  type: 'DELETE_TODO_SUCCESS',
  payload: id,
})
export const deleteTodoPending = () => ({
  type: 'DELETE_TODO_PENDING',
})
export const deleteTodoError = payload => ({
  type: 'DELETE_TODO_ERROR',
  payload,
})
export const setSearch = query => ({
  type: 'SET_SEARCH',
  payload: query,
})
export const toggleSort = () => ({
  type: 'TOGGLE_SORT',
})
export const fetchTodosSuccess = payload => ({
  type: 'FETCH_TODO_SUCCESS',
  payload,
})
export const fetchTodosError = payload => ({
  type: 'FETCH_TODO_ERROR',
  payload,
})
export const fetchTodosPending = () => ({
  type: 'FETCH_TODO_PENDING',
})
export const updateTodoSuccess = todo => ({
  type: 'UPDATE_TODO_SUCCESS',
  payload: todo,
})
export const updateTodoPending = () => ({
  type: 'UPDATE_TODO_PENDING',
})
export const updateTodoError = error => ({
  type: 'UPDATE_TODO_ERROR',
  payload: error,
})
export const fetchTodos = () => {
  return async dispatch => {
    dispatch(fetchTodosPending())
    try {
      const response = await fetch('http://localhost:3001/todos')
      if (!response.ok) {
        throw new Error('Failed to fetch todos')
      }
      const todos = await response.json()

      dispatch(fetchTodosSuccess(todos))
    } catch (error) {
      dispatch(fetchTodosError(error))
    }
  }
}
export const removeTodo = id => {
  return async dispatch => {
    dispatch(deleteTodoPending())
    try {
      const response = await fetch(`http://localhost:3001/todos/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Failed to delete todo')
      }
      dispatch(deleteTodoSuccess(id))
    } catch (error) {
      dispatch(deleteTodoError(error))
    }
  }
}
export const createTodo = payload => {
  return async dispatch => {
    dispatch(addTodoPending())
    try {
      const response = await fetch('http://localhost:3001/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, completed: false }),
      })
      if (!response.ok) {
        throw new Error('Failed to create todo')
      }

      const newTodo = await response.json()

      dispatch(addTodoSuccess(newTodo))
    } catch (error) {
      dispatch(addTodoError(error))
    }
  }
}
export const updateTodo = (id, newText) => {
  return async dispatch => {
    dispatch(updateTodoPending())
    try {
      const response = await fetch(`http://localhost:3001/todos/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: newText }),
      })
      if (!response.ok) {
        throw new Error('Failed to update todo')
      }
      const updatedTodo = await response.json()
      dispatch(updateTodoSuccess(updatedTodo))
    } catch (error) {
      dispatch(updateTodoError(error))
    }
  }
}
