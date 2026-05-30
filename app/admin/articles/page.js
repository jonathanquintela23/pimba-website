'use client'

import { useState, useEffect, useRef } from 'react'

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ title: '', slug: '', excerpt: '', content: '', image: '', published: false })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef()

  useEffect(() => {
    fetchArticles()
  }, [])

  async function fetchArticles() {
    setLoading(true)
    try {
      const res = await fetch('/api/articles')
      setArticles(await res.json())
    } catch { setError('Failed to load articles') }
    setLoading(false)
  }

  function openNew() {
    setEditing(null)
    setForm({ title: '', slug: '', excerpt: '', content: '', image: '', published: false })
    setShowForm(true)
    setError('')
  }

  function openEdit(a) {
    setEditing(a.id)
    setForm({ title: a.title, slug: a.slug, excerpt: a.excerpt, content: a.content, image: a.image, published: a.published })
    setShowForm(true)
    setError('')
  }

  function handleTitleChange(val) {
    setForm(f => ({ ...f, title: val, slug: f.slug === slugify(f.title) || !f.slug ? slugify(val) : f.slug }))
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
    if (!form.title) { setError('Title is required'); return }
    setSaving(true); setError('')
    try {
      const url = editing ? `/api/articles/${editing}` : '/api/articles'
      const method = editing ? 'PUT' : 'POST'
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'Failed to save'); setSaving(false); return }
      await fetchArticles()
      setShowForm(false)
    } catch { setError('Failed to save article') }
    setSaving(false)
  }

  async function handleDelete(id) {
    if (!confirm('Delete this article? This cannot be undone.')) return
    try {
      await fetch(`/api/articles/${id}`, { method: 'DELETE' })
      setArticles(prev => prev.filter(a => a.id !== id))
    } catch { setError('Failed to delete article') }
  }

  async function togglePublished(article) {
    try {
      const res = await fetch(`/api/articles/${article.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...article, published: !article.published })
      })
      if (res.ok) {
        setArticles(prev => prev.map(a => a.id === article.id ? { ...a, published: !a.published } : a))
      }
    } catch { setError('Failed to update') }
  }

  const inputStyle = { width: '100%', background: '#0d0d0d', border: '1px solid #1e1e1e', color: '#f0f0f0', padding: '0.6rem 0.8rem', fontSize: '0.9rem', outline: 'none', borderRadius: '2px', fontFamily: 'var(--font-body)' }
  const labelStyle = { display: 'block', fontSize: '0.75rem', color: '#555', marginBottom: '0.3rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.12em', textTransform: 'uppercase' }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', color: '#eee', letterSpacing: '0.04em' }}>ARTICLES</h1>
        <button onClick={openNew} className="btn-neon" style={{ fontSize: '0.9rem', borderColor: '#bf00ff', color: '#bf00ff' }}>+ NEW ARTICLE</button>
      </div>

      {error && <div style={{ background: '#ff004015', border: '1px solid #ff004040', color: '#ff6080', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</div>}

      {/* Article form */}
      {showForm && (
        <div style={{ background: '#0a0a0a', border: '1px solid #1e1e1e', padding: '1.5rem', marginBottom: '2rem' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', color: '#eee', letterSpacing: '0.06em', marginBottom: '1.5rem' }}>{editing ? 'EDIT ARTICLE' : 'NEW ARTICLE'}</h2>
          <form onSubmit={handleSave}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Title *</label>
              <input style={inputStyle} value={form.title} onChange={e => handleTitleChange(e.target.value)} placeholder="Article title" required />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Slug (URL)</label>
              <input style={{ ...inputStyle, color: '#666' }} value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} placeholder="auto-generated-from-title" />
              <p style={{ fontSize: '0.75rem', color: '#333', marginTop: '0.25rem' }}>URL: /articles/{form.slug || 'slug'}</p>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Cover Image</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input style={{ ...inputStyle, flex: 1 }} value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} placeholder="/uploads/image.jpg or URL" />
                <button type="button" onClick={() => fileRef.current.click()} className="btn-neon" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem', whiteSpace: 'nowrap', borderColor: '#bf00ff', color: '#bf00ff' }}>
                  {uploading ? '...' : 'UPLOAD'}
                </button>
                <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} style={{ display: 'none' }} />
              </div>
              {form.image && <img src={form.image} alt="" style={{ marginTop: '0.5rem', height: '60px', border: '1px solid #1e1e1e', objectFit: 'cover' }} />}
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Excerpt (short summary)</label>
              <textarea style={{ ...inputStyle, minHeight: '60px', resize: 'vertical' }} value={form.excerpt} onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))} placeholder="Short description shown in article cards..." />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Content</label>
              <p style={{ fontSize: '0.75rem', color: '#333', marginBottom: '0.3rem' }}>You can write plain text or HTML. New lines are shown as line breaks.</p>
              <textarea style={{ ...inputStyle, minHeight: '250px', resize: 'vertical' }} value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} placeholder="Write your article here...

You can use HTML like <b>bold</b>, <i>italic</i>, <a href='url'>links</a>, <h2>headings</h2>.

Or just write plain text — line breaks will be preserved." />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <input type="checkbox" id="published" checked={form.published} onChange={e => setForm(f => ({ ...f, published: e.target.checked }))} style={{ width: '16px', height: '16px', accentColor: '#bf00ff' }} />
              <label htmlFor="published" style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', color: '#888', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Published (visible on site)</label>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button type="submit" disabled={saving} className="btn-solid" style={{ fontSize: '0.95rem', opacity: saving ? 0.7 : 1, background: '#bf00ff', borderColor: '#bf00ff' }}>{saving ? 'SAVING...' : editing ? 'UPDATE ARTICLE' : 'PUBLISH ARTICLE'}</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-neon" style={{ fontSize: '0.95rem', borderColor: '#333', color: '#666' }}>CANCEL</button>
            </div>
          </form>
        </div>
      )}

      {/* Articles table */}
      {loading ? (
        <div style={{ color: '#444', padding: '3rem', textAlign: 'center', fontFamily: 'var(--font-heading)', letterSpacing: '0.1em' }}>LOADING...</div>
      ) : articles.length === 0 ? (
        <div style={{ color: '#444', padding: '3rem', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>NO ARTICLES YET</p>
          <p style={{ fontSize: '0.9rem' }}>Click &quot;New Article&quot; to write your first piece.</p>
        </div>
      ) : (
        <div style={{ background: '#0a0a0a', border: '1px solid #1a1a1a', overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #1a1a1a', background: '#080808' }}>
                  {['', 'Title', 'Slug', 'Status', 'Date', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '0.75rem 0.8rem', textAlign: 'left', fontFamily: 'var(--font-heading)', fontSize: '0.7rem', letterSpacing: '0.15em', color: '#444', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {articles.map(a => (
                  <tr key={a.id} style={{ borderBottom: '1px solid #111' }}>
                    <td style={{ padding: '0.75rem 0.8rem', width: '50px' }}>
                      {a.image ? <img src={a.image} alt="" style={{ width: '40px', height: '40px', objectFit: 'cover', border: '1px solid #1a1a1a' }} /> : <div style={{ width: '40px', height: '40px', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2a2a2a', fontSize: '1rem' }}>◆</div>}
                    </td>
                    <td style={{ padding: '0.75rem 0.8rem' }}>
                      <p style={{ color: '#eee', fontSize: '0.9rem' }}>{a.title}</p>
                      {a.excerpt && <p style={{ color: '#444', fontSize: '0.78rem', marginTop: '0.1rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '200px' }}>{a.excerpt}</p>}
                    </td>
                    <td style={{ padding: '0.75rem 0.8rem', color: '#555', fontSize: '0.8rem', fontFamily: 'monospace' }}>{a.slug}</td>
                    <td style={{ padding: '0.75rem 0.8rem' }}>
                      <button onClick={() => togglePublished(a)} style={{ background: 'none', border: `1px solid ${a.published ? '#bf00ff40' : '#333'}`, color: a.published ? '#bf00ff' : '#444', padding: '0.25rem 0.6rem', cursor: 'pointer', fontSize: '0.75rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.08em', transition: 'all 0.2s' }}>
                        {a.published ? 'PUBLISHED' : 'DRAFT'}
                      </button>
                    </td>
                    <td style={{ padding: '0.75rem 0.8rem', color: '#555', fontSize: '0.8rem' }}>{new Date(a.createdAt).toLocaleDateString()}</td>
                    <td style={{ padding: '0.75rem 0.8rem' }}>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button onClick={() => openEdit(a)} style={{ background: 'none', border: '1px solid #2a2a2a', color: '#888', padding: '0.3rem 0.7rem', cursor: 'pointer', fontSize: '0.8rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.08em' }}>EDIT</button>
                        <button onClick={() => handleDelete(a.id)} className="btn-danger" style={{ padding: '0.3rem 0.7rem', fontSize: '0.8rem' }}>DEL</button>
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
