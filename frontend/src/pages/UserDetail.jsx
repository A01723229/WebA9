import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export default function UserDetail({ token }) {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await fetch(`${API_URL}/users/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await res.json()
        setUser(data)
      } catch {
        setError('No se pudo cargar el usuario')
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [id, token])

  if (loading) return <p style={{ padding: '24px' }}>Cargando...</p>
  if (error) return <p style={{ padding: '24px', color: 'red' }}>{error}</p>
  if (!user) return <p style={{ padding: '24px' }}>Usuario no encontrado.</p>

  return (
    <div style={{ padding: '24px', textAlign: 'left' }}>
      <Link to="/users" style={{ color: 'var(--accent)', textDecoration: 'none' }}>
        ← Volver a la lista
      </Link>

      <h1>Detalle de Usuario</h1>

      <div style={{
        border: '1px solid var(--border)',
        borderRadius: '8px',
        padding: '24px',
        maxWidth: '480px',
      }}>
        <p><strong>Nombre:</strong> {user.name || '—'}</p>
        <p><strong>Usuario:</strong> {user.username}</p>
        <p><strong>Rol:</strong> {user.role || 'user'}</p>
        <p><strong>ID:</strong> <code>{user._id}</code></p>
        <p><strong>Creado:</strong> {user.createdAt ? new Date(user.createdAt).toLocaleDateString('es') : '—'}</p>
      </div>
    </div>
  )
}
