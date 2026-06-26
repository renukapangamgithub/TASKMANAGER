import axios from 'axios'

// Base instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
})

// JWT token attach karo har request me
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// ─── Auth APIs ───────────────────────────────────────

export const registerUser = (data) => api.post('/auth/register', data)

export const loginUser = (data) => api.post('/auth/login', data)

export const getMe = () => api.get('/auth/me')

// ─── Task APIs ───────────────────────────────────────

export const getAllTasks = (params) => api.get('/tasks', { params })

export const createTask = (data) => api.post('/tasks', data)

export const updateTask = (id, data) => api.put(`/tasks/${id}`, data)

export const deleteTask = (id) => api.delete(`/tasks/${id}`)

export default api