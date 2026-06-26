import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const { login, register, loading } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const result = isLogin
      ? await login(form.email, form.password)
      : await register(form.name, form.email, form.password)
    if (result.success) {
      toast.success(isLogin ? 'Welcome back!' : 'Account created!')
      navigate('/dashboard')
    } else {
      toast.error(result.error)
    }
  }

  const inputStyle = {
    width: '100%',
    height: '44px',
    padding: '0 14px',
    border: '1px solid #eeeeee',
    borderRadius: '10px',
    fontSize: '14px',
    color: '#111',
    background: '#fafafa',
    transition: 'border-color 0.15s',
  }

  const labelStyle = {
    fontSize: '13px',
    fontWeight: '600',
    color: '#555',
    display: 'block',
    marginBottom: '7px',
  }

  return (
    <div style={{ minHeight: '100vh', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>

        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div style={{ width: '44px', height: '44px', background: '#111', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', letterSpacing: '-0.5px', color: '#111' }}>TaskFlow</h1>
          <p style={{ fontSize: '14px', color: '#aaa', marginTop: '4px' }}>Manage your work, stay on track</p>
        </div>

        <div style={{ background: '#fff', border: '1px solid #f0f0f0', borderRadius: '16px', padding: '32px' }}>
          <div style={{ display: 'flex', background: '#f5f5f5', borderRadius: '10px', padding: '4px', marginBottom: '28px' }}>
            {['Sign in', 'Sign up'].map((label, i) => (
              <button key={label} onClick={() => setIsLogin(i === 0)}
                style={{
                  flex: 1, padding: '8px', fontSize: '13px', fontWeight: '600',
                  borderRadius: '8px', border: 'none', cursor: 'pointer', transition: 'all 0.15s',
                  background: (isLogin ? i === 0 : i === 1) ? '#fff' : 'transparent',
                  color: (isLogin ? i === 0 : i === 1) ? '#111' : '#999',
                  boxShadow: (isLogin ? i === 0 : i === 1) ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
                }}>
                {label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {!isLogin && (
              <div>
                <label style={labelStyle}>Full name</label>
                <input name="name" value={form.name} onChange={handleChange}
                  placeholder="Your name" required={!isLogin} style={inputStyle} />
              </div>
            )}
            <div>
              <label style={labelStyle}>Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange}
                placeholder="you@example.com" required style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Password</label>
              <input type="password" name="password" value={form.password} onChange={handleChange}
                placeholder="Min 6 characters" required minLength={6} style={inputStyle} />
            </div>
            <button type="submit" disabled={loading}
              style={{ height: '44px', background: '#111', color: '#fff', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.6 : 1, marginTop: '4px', letterSpacing: '0.1px' }}>
              {loading ? 'Please wait…' : isLogin ? 'Sign in' : 'Create account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AuthPage