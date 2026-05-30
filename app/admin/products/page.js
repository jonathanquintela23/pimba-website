'use client'

import { useState, useEffect, useRef } from 'react'

export default function AdminProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', description: '', price: '', stock: '', category: '', image: '', videoUrl: '', featured: false })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef()

  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts() {
    setLoading(true)
    try {
      const res = await fetch('/api/products')
      setProducts(await res.json())
    } catch { setError('Failed to load products') }
    setLoading(false)
  }

  function openNew() {
    setEditing(null)
    setForm({ name: '', description: '', price: '', stock: '0', category: '', image: '', videoUrl: '', featured: false })
    setShowForm(true)
    setError('')
  }

  function openEdit(p) {
    setEditing(p.id)
    setForm({ name: p.name, description: p.description, price: String(p.price), stock: String(p.stock), category: p.category, image: p.image, videoUrl: p.videoUrl, featured: p.featured })
    setShowForm(true)
    setError('')
  }

  async function handleUpload(e) {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    const fd = new FormData()
    fd.append('file', file)
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: fd })
      const data = await res.json()
      if (data.url) setForm(f => ({ ...f, image: data.url }))
      else setError(data.error || 'Upload failed')
    } catch { setError('Upload failed') }
    setUploading(false)
  }

  async function handleSave(e) {
    e.preventDefault()
    if (!form.name || !form.price) { setError('Name and price are required'); return }
    setSaving(true); setError('')
    try {
      const url = editing ? `/api/products/${editing}` : '/api/products'
      const method = editing ? 'PUT' : 'POST'
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'Failed to save'); setSaving(false); return }
      await fetchProducts()
      setShowForm(false)
    } catch { setError('Failed to save product') }
    setSaving(false)
  }

  async function handleDelete(id) {
    if (!confirm('Delete this product? This cannot be undone.')) return
    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE' })
      setProducts(prev => prev.filter(p => p.id !== id))
    } catch { setError('Failed to delete product') }
  }

  const inputStyle = { width: '100%', background: '#0d0d0d', border: '1px solid #1e1e1e', color: '#f0f0f0', padding: '0.6rem 0.8rem', fontSize: '0.9rem', outline: 'none', borderRadius: '2px', fontFamily: 'var(--font-body)' }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', color: '#eee', letterSpacing: '0.04em' }}>PRODUCTS</h1>
        <button onClick={openNew} className="btn-neon" style={{ fontSize: '0.9rem' }}>+ ADD PRODUCT</button>
      </div>

      {error && <div style={{ background: '#ff004015', border: '1px solid #ff004040', color: '#ff6080', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</div>}

      {/* Form */}
      {showForm && (
        <div style={{ background: '#0a0a0a', border: '1px solid #1e1e1e', padding: '1.5rem', marginBottom: '2rem' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', color: '#eee', letterSpacing: '0.06em', marginBottom: '1.5rem' }}>{editing ? 'EDIT PRODUCT' : 'NEW PRODUCT'}</h2>
          <form onSubmit={handleSave}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: '#555', marginBottom: '0.3rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Name *</label>
                <input style={inputStyle} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Product name" required />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: '#555', marginBottom: '0.3rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Price (€) *</label>
                <input style={inputStyle} type="number" step="0.01" min="0" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder="29.99" required />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: '#555', marginBottom: '0.3rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Stock</label>
                <input style={inputStyle} type="number" min="0" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} placeholder="0" />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: '#555', marginBottom: '0.3rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Category</label>
                <input style={inputStyle} value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} placeholder="e.g. Apparel" />
              </div>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: '0.75rem', color: '#555', marginBottom: '0.3rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Description</label>
              <textarea style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Product description..." />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: '#555', marginBottom: '0.3rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Image</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input style={{ ...inputStyle, flex: 1 }} value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} placeholder="/uploads/image.jpg or URL" />
                  <button type="button" onClick={() => fileRef.current.click()} className="btn-neon" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem', whiteSpace: 'nowrap' }}>
                    {uploading ? '...' : 'UPLOAD'}
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} style={{ display: 'none' }} />
                </div>
                {form.image && <img src={form.image} alt="" style={{ marginTop: '0.5rem', height: '60px', width: '60px', objectFit: 'cover', border: '1px solid #1e1e1e' }} />}
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: '#555', marginBottom: '0.3rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Video URL (YouTube)</label>
                <input style={inputStyle} value={form.videoUrl} onChange={e => setForm(f => ({ ...f, videoUrl: e.target.value }))} placeholder="https://youtube.com/watch?v=..." />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <input type="checkbox" id="featured" checked={form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))} style={{ width: '16px', height: '16px', accentColor: '#00f5ff' }} />
              <label htmlFor="featured" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', color: '#888', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Featured on homepage</label>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button type="submit" disabled={saving} className="btn-solid" style={{ fontSize: '0.95rem', opacity: saving ? 0.7 : 1 }}>{saving ? 'SAVING...' : editing ? 'UPDATE PRODUCT' : 'CREATE PRODUCT'}</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-neon" style={{ fontSize: '0.95rem', borderColor: '#333', color: '#666' }}>CANCEL</button>
            </div>
          </form>
        </div>
      )}

      {/* Products table */}
      {loading ? (
        <div style={{ color: '#444', padding: '3rem', textAlign: 'center', fontFamily: 'var(--font-heading)', letterSpacing: '0.1em' }}>LOADING...</div>
      ) : products.length === 0 ? (
        <div style={{ color: '#444', padding: '3rem', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>NO PRODUCTS YET</p>
          <p style={{ fontSize: '0.9rem' }}>Click &quot;Add Product&quot; to create your first drop.</p>
        </div>
      ) : (
        <div style={{ background: '#0a0a0a', border: '1px solid #1a1a1a', overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #1a1a1a', background: '#080808' }}>
                  {['', 'Name', 'Price', 'Stock', 'Category', 'Featured', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '0.75rem 0.8rem', textAlign: 'left', fontFamily: 'var(--font-heading)', fontSize: '0.7rem', letterSpacing: '0.15em', color: '#444', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id} style={{ borderBottom: '1px solid #111' }}>
                    <td style={{ padding: '0.75rem 0.8rem', width: '50px' }}>
                      {p.image ? <img src={p.image} alt="" style={{ width: '40px', height: '40px', objectFit: 'cover', border: '1px solid #1a1a1a' }} /> : <div style={{ width: '40px', height: '40px', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2a2a2a', fontSize: '1rem' }}>◈</div>}
                    </td>
                    <td style={{ padding: '0.75rem 0.8rem' }}>
                      <p style={{ color: '#eee', fontSize: '0.9rem' }}>{p.name}</p>
                      {p.description && <p style={{ color: '#444', fontSize: '0.78rem', marginTop: '0.1rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '200px' }}>{p.description}</p>}
                    </td>
                    <td style={{ padding: '0.75rem 0.8rem', color: '#00f5ff', fontFamily: 'var(--font-heading)', fontSize: '0.95rem' }}>€{Number(p.price).toFixed(2)}</td>
                    <td style={{ padding: '0.75rem 0.8rem', color: p.stock === 0 ? '#ff4060' : p.stock <= 5 ? '#ffea00' : '#00ff41', fontFamily: 'var(--font-heading)', fontSize: '0.9rem' }}>{p.stock}</td>
                    <td style={{ padding: '0.75rem 0.8rem', color: '#555', fontSize: '0.85rem' }}>{p.category || '—'}</td>
                    <td style={{ padding: '0.75rem 0.8rem', color: p.featured ? '#00ff41' : '#333', fontFamily: 'var(--font-heading)', fontSize: '0.8rem' }}>{p.featured ? '★' : '—'}</td>
                    <td style={{ padding: '0.75rem 0.8rem' }}>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button onClick={() => openEdit(p)} style={{ background: 'none', border: '1px solid #2a2a2a', color: '#888', padding: '0.3rem 0.7rem', cursor: 'pointer', fontSize: '0.8rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.08em' }}>EDIT</button>
                        <button onClick={() => handleDelete(p.id)} className="btn-danger" style={{ padding: '0.3rem 0.7rem', fontSize: '0.8rem' }}>DEL</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
