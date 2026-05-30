'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (data.ok) {
        router.push('/admin')
        router.refresh()
      } else {
        setError(data.error || 'Invalid credentials')
      }
    } catch {
      setError('Connection error. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#050505', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', color: '#00f5ff', textShadow: '0 0 20px #00f5ff60', letterSpacing: '0.1em' }}>PIMBA</h1>
          <p style={{ color: '#444', fontSize: '0.85rem', letterSpacing: '0.15em', fontFamily: 'var(--font-heading)', textTransform: 'uppercase' }}>Admin Panel</p>
        </div>

        <form onSubmit={handleSubmit} style={{ background: '#0a0a0a', border: '1px solid #1a1a1a', padding: '2rem' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: '#eee', letterSpacing: '0.08em', marginBottom: '1.5rem' }}>LOGIN</h2>

          {error && (
            <div style={{ background: '#ff004015', border: '1px solid #ff004040', color: '#ff6080', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
              {error}
            </div>
          )}

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '0.15em', color: '#555', marginBottom: '0.4rem', textTransform: 'uppercase' }}>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="input-dark" placeholder="admin@pimba.com" />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '0.15em', color: '#555', marginBottom: '0.4rem', textTransform: 'uppercase' }}>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="input-dark" placeholder="••••••••" />
          </div>

          <button type="submit" disabled={loading} className="btn-solid" style={{ width: '100%', fontSize: '1.1rem', opacity: loading ? 0.7 : 1 }}>
            {loading ? 'LOGGING IN...' : 'LOGIN'}
          </button>
        </form>
      </div>
    </div>
  )
}
