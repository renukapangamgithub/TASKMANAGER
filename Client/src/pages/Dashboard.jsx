import React, { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTasks } from '../context/TaskContext'
import TaskCard from '../components/TaskCard'
import TaskModal from '../components/TaskModal'
import toast from 'react-hot-toast'

const STATUS_TABS = ['All', 'Pending', 'In Progress', 'Completed']
const PRIORITY_OPTIONS = ['All', 'Low', 'Medium', 'High']

const Dashboard = () => {
  const { user, logout } = useAuth()
  const { tasks, stats, loading, filters, fetchTasks, createTask, updateTask, deleteTask, setFilters } = useTasks()
  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [searchInput, setSearchInput] = useState('')

  useEffect(() => { fetchTasks(filters) }, [filters])

  const handleLogout = () => { logout(); navigate('/login') }

  const handleSearch = useCallback((e) => {
    setSearchInput(e.target.value)
    setFilters({ search: e.target.value })
  }, [setFilters])

  const handleSave = async (formData) => {
    const result = editingTask ? await updateTask(editingTask._id, formData) : await createTask(formData)
    if (result.success) {
      toast.success(editingTask ? 'Task updated!' : 'Task created!')
      setShowModal(false)
      setEditingTask(null)
      fetchTasks(filters)
    } else {
      toast.error(result.error)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return
    const result = await deleteTask(id)
    if (result.success) { toast.success('Task deleted'); fetchTasks(filters) }
    else toast.error(result.error)
  }

  const handleStatusChange = async (id, status) => {
    await updateTask(id, { status })
    fetchTasks(filters)
  }

  const handleEdit = (task) => { setEditingTask(task); setShowModal(true) }
  const getCount = (s) => stats.find(x => x._id === s)?.count || 0
  const total = getCount('Pending') + getCount('In Progress') + getCount('Completed')

  const statCards = [
    { label: 'Total',       value: total,                  barClass: 'bg-[#6c47ff]' },
    { label: 'Pending',     value: getCount('Pending'),     barClass: 'bg-amber-400' },
    { label: 'In progress', value: getCount('In Progress'), barClass: 'bg-blue-500' },
    { label: 'Completed',   value: getCount('Completed'),   barClass: 'bg-green-500' },
  ]

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-gray-100 px-7 h-[60px] flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-[#111] rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <span className="text-[15px] font-bold tracking-tight text-[#111]">TaskFlow</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[13px] text-[#aaa]">{user?.name}</span>
          <div className="w-8 h-8 rounded-full bg-[#f3f0ff] text-[#6c47ff] flex items-center justify-center text-[13px] font-bold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <button
            onClick={handleLogout}
            className="text-[13px] text-[#999] bg-transparent border border-[#eee] px-3.5 py-1.5 rounded-[7px] cursor-pointer font-medium transition-colors duration-150 hover:bg-red-50 hover:text-red-600 hover:border-red-300"
          >
            Sign out
          </button>
        </div>
      </header>

      <main className="max-w-[980px] mx-auto px-7 py-9">

        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 className="text-[26px] font-bold tracking-tight text-[#111]">My tasks</h1>
            <p className="text-sm text-[#aaa] mt-0.5">Track and manage your work</p>
          </div>
          <button
            onClick={() => { setEditingTask(null); setShowModal(true) }}
            className="h-10 px-5 bg-[#111] text-white border-none rounded-lg text-[13px] font-semibold cursor-pointer flex items-center gap-1.5 tracking-[0.1px] hover:bg-[#333] transition-colors duration-150"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            New task
          </button>
        </div>

        <div className="grid grid-cols-4 gap-3.5 mb-8">
          {statCards.map(({ label, value, barClass }) => (
            <div key={label} className="bg-white border border-gray-200 rounded-2xl p-5 relative overflow-hidden">
              <div className={`absolute top-0 left-0 right-0 h-[3px] ${barClass} rounded-t-[3px]`} />
              <div className="text-[30px] font-bold tracking-[-1px] text-[#111] mb-1">{value}</div>
              <div className="text-[12px] text-[#aaa] font-medium uppercase tracking-[0.5px]">{label}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-2.5 mb-[18px]">
          <div className="flex-1 relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#bbb]"
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              value={searchInput}
              onChange={handleSearch}
              placeholder="Search tasks…"
              className="w-full h-10 pl-[38px] border border-[#eee] rounded-lg text-[13px] text-[#111] bg-[#fafafa] outline-none focus:border-gray-300"
            />
          </div>
          <select
            value={filters.priority}
            onChange={e => setFilters({ priority: e.target.value })}
            className="h-10 px-3 border border-[#eee] rounded-lg text-[13px] text-[#666] bg-[#fafafa] outline-none cursor-pointer"
          >
            {PRIORITY_OPTIONS.map(p => (
              <option key={p}>{p === 'All' ? 'All priorities' : p}</option>
            ))}
          </select>
        </div>

        <div className="flex gap-1 border-b border-[#f0f0f0] mb-6">
          {STATUS_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setFilters({ status: tab })}
              className={`px-4 py-2 text-[13px] border-none bg-transparent cursor-pointer whitespace-nowrap -mb-px transition-all duration-150
                ${filters.status === tab
                  ? 'font-semibold text-[#111] border-b-2 border-[#111]'
                  : 'font-medium text-[#999] border-b-2 border-transparent'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20 text-[#aaa] text-sm">Loading tasks…</div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-4xl mb-3">📋</div>
            <p className="font-semibold text-[#333] mb-1">No tasks found</p>
            <p className="text-[13px] text-[#aaa]">
              {filters.status !== 'All' || filters.search
                ? 'Try changing your filters'
                : 'Create your first task to get started'}
            </p>
          </div>
        ) : (
          <div className="grid gap-3.5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
            {tasks.map(task => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <TaskModal
          task={editingTask}
          onClose={() => { setShowModal(false); setEditingTask(null) }}
          onSave={handleSave}
        />
      )}
    </div>
  )
}

export default Dashboard
