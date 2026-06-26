import React, { createContext, useContext, useReducer, useCallback } from 'react'
import {
  getAllTasks,
  createTask as createTaskApi,
  updateTask as updateTaskApi,
  deleteTask as deleteTaskApi,
} from '../services/api'

const TaskContext = createContext()

const initialState = {
  tasks: [],
  stats: [],
  loading: false,
  error: null,
  filters: { status: 'All', priority: 'All', search: '' },
}

const taskReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: true, error: null }
    case 'SET_TASKS':
      return { ...state, loading: false, tasks: action.payload.tasks, stats: action.payload.stats }
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] }
    case 'UPDATE_TASK':
      return { ...state, tasks: state.tasks.map(t => t._id === action.payload._id ? action.payload : t) }
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter(t => t._id !== action.payload) }
    case 'SET_ERROR':
      return { ...state, loading: false, error: action.payload }
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } }
    default:
      return state
  }
}

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState)

  const fetchTasks = useCallback(async (filters = {}) => {
    dispatch({ type: 'SET_LOADING' })
    try {
      const params = {}
      if (filters.status && filters.status !== 'All') params.status = filters.status
      if (filters.priority && filters.priority !== 'All') params.priority = filters.priority
      if (filters.search) params.search = filters.search
      const { data } = await getAllTasks(params)
      dispatch({ type: 'SET_TASKS', payload: data })
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.response?.data?.message || 'Failed to load tasks' })
    }
  }, [])

  const createTask = async (taskData) => {
    try {
      const { data } = await createTaskApi(taskData)  // ✅ Api wala
      dispatch({ type: 'ADD_TASK', payload: data.task })
      return { success: true }
    } catch (err) {
      return { success: false, error: err.response?.data?.message || 'Failed to create task' }
    }
  }

  const updateTask = async (id, taskData) => {
    try {
      const { data } = await updateTaskApi(id, taskData)  // ✅ Api wala
      dispatch({ type: 'UPDATE_TASK', payload: data.task })
      return { success: true }
    } catch (err) {
      return { success: false, error: err.response?.data?.message || 'Failed to update task' }
    }
  }

  const deleteTask = async (id) => {
    try {
      await deleteTaskApi(id)  // ✅ Api wala
      dispatch({ type: 'DELETE_TASK', payload: id })
      return { success: true }
    } catch (err) {
      return { success: false, error: err.response?.data?.message || 'Failed to delete task' }
    }
  }

  const setFilters = (filters) => dispatch({ type: 'SET_FILTERS', payload: filters })

  return (
    <TaskContext.Provider value={{ ...state, fetchTasks, createTask, updateTask, deleteTask, setFilters }}>
      {children}
    </TaskContext.Provider>
  )
}

export const useTasks = () => {
  const context = useContext(TaskContext)
  if (!context) throw new Error('useTasks must be used within TaskProvider')
  return context
}