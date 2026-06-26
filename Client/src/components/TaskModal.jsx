import React, { useState, useEffect } from 'react'

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Completed']
const PRIORITY_OPTIONS = ['Low', 'Medium', 'High']

const TaskModal = ({ task, onClose, onSave }) => {
  const [form, setForm] = useState({ title: '', description: '', status: 'Pending', priority: 'Medium', dueDate: '' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (task) setForm({ title: task.title || '', description: task.description || '', status: task.status || 'Pending', priority: task.priority || 'Medium', dueDate: task.dueDate ? task.dueDate.split('T')[0] : '' })
  }, [task])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    await onSave({ ...form, dueDate: form.dueDate || null })
    setSaving(false)
  }

  const inputStyle = { width: '100%', height: '42px', padding: '0 12px', border: '1px solid #eee', borderRadius: '10px', fontSize: '14px', color: '#111', background: '#fafafa' }
  const labelStyle = { fontSize: '13px', fontWeight: '600', color: '#555', display: 'block', marginBottom: '7px' }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '16px' }} onClick={onClose}>
      <div style={{ background: '#fff', borderRadius: '18px', width: '100%', maxWidth: '480px', border: '1px solid #f0f0f0', boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }} onClick={e => e.stopPropagation()}>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '22px 24px', borderBottom: '1px solid #f5f5f5' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '700', letterSpacing: '-0.3px' }}>{task ? 'Edit task' : 'New task'}</h2>
          <button onClick={onClose} style={{ width: '30px', height: '30px', border: '1px solid #eee', background: '#fafafa', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div>
            <label style={labelStyle}>Title *</label>
            <input name="title" value={form.title} onChange={handleChange} required placeholder="What needs to be done?" style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Add more details…" rows={3}
              style={{ ...inputStyle, height: 'auto', padding: '10px 12px', resize: 'none', lineHeight: '1.6' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Status</label>
              <select name="status" value={form.status} onChange={handleChange} style={inputStyle}>
                {STATUS_OPTIONS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Priority</label>
              <select name="priority" value={form.priority} onChange={handleChange} style={inputStyle}>
                {PRIORITY_OPTIONS.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label style={labelStyle}>Due date</label>
            <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} style={inputStyle} />
          </div>
          <div style={{ display: 'flex', gap: '10px', paddingTop: '4px' }}>
            <button type="button" onClick={onClose}
              style={{ flex: 1, height: '42px', border: '1px solid #eee', background: '#fff', borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', color: '#666' }}>
              Cancel
            </button>
            <button type="submit" disabled={saving}
              style={{ flex: 1, height: '42px', background: '#111', color: '#fff', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: saving ? 'not-allowed' : 'pointer', opacity: saving ? 0.6 : 1 }}>
              {saving ? 'Saving…' : task ? 'Save changes' : 'Create task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TaskModal