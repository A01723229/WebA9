import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import LifecycleComponent from '../components/LifecycleComponent'

export default function UserList({ users, fetchUsers, loading, error }) {
  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  return (
    <div style={{ padding: '24px', textAlign: 'left' }}>
      <h1>Lista de Usuarios</h1>

      <LifecycleComponent title="Demo — Ciclo de Vida del Componente" />

      {loading && <p>Cargando usuarios...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {users.map(u => (
            <li key={u._id} style={{
              margin: '8px 0',
              padding: '12px 16px',
              border: '1px solid var(--border)',
              borderRadius: '6px',
            }}>
              {/* URL dinámica: /users/:id */}
              <Link to={`/users/${u._id}`} style={{ textDecoration: 'none', color: 'var(--accent)' }}>
                <strong>{u.name || u.username}</strong>
                <span style={{ color: 'var(--text)', fontSize: '14px', marginLeft: '8px' }}>
                  @{u.username}
                </span>
                {u.role === 'admin' && (
                  <span style={{ marginLeft: '8px', fontSize: '12px', color: 'var(--accent)' }}>
                    [admin]
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}

      {!loading && users.length === 0 && !error && (
        <p>No hay usuarios registrados.</p>
      )}
    </div>
  )
}
