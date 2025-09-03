const initialState = {
  todos: [],
  isError: null,
  isLoading: false,
}

export const todosReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case 'FETCH_TODO_PENDING':
      return { ...state, isLoading: true }
    case 'FETCH_TODO_SUCCESS': {
      return { ...state, todos: payload, isLoading: false }
    }
    case 'FETCH_TODO_ERROR': {
      return { ...state, isError: payload.message, isLoading: false }
    }

    case 'DELETE_TODO_PENDING':
      return { ...state, isLoading: true }
    case 'DELETE_TODO_SUCCESS':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== payload),
        isLoading: false,
      }
    case 'DELETE_TODO_ERROR':
      return { ...state, isError: payload.message, isLoading: false }

    case 'ADD_TODO_PENDING':
      return { ...state, isLoading: true }

    case 'ADD_TODO_SUCCESS':
      return { ...state, todos: [...state.todos, payload], isLoading: false }

    case 'ADD_TODO_ERROR':
      return { ...state, isError: payload.message, isLoading: false }

    case 'UPDATE_DATA_PENDING':
      return { ...state, isLoading: true }

    case 'UPDATE_TODO_SUCCESS':
      return {
        ...state,
        todos: state.todos.map(todo => (todo.id === payload.id ? payload : todo)),
        isLoading: false,
      }

    case 'UPDATE_TODO_ERROR':
      return { ...state, isError: payload.message, isLoading: false }

    default:
      return state
  }
}

export const uiReducer = (state = { searchQuery: '', sorting: false }, action) => {
  switch (action.type) {
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.query }

    case 'TOGGLE_SORT':
      return { ...state, sorting: !state.sorting }
    default:
      return state
  }
}
