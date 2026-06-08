import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import { useAdmin } from './hooks/useAdmin'
import Login from './pages/Login'
import UserList from './pages/UserList'
import UserDetail from './pages/UserDetail'

function ProtectedRoute({ children, isAuthenticated }) {
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  const { token, user, error, login, logout, isAuthenticated } = useAuth()
  const { isAdmin, users, loading, adminError, fetchUsers } = useAdmin(token, user)

  return (
    <BrowserRouter>
      <nav style={{
        padding: '12px 24px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <strong>WebA8</strong>
          {isAuthenticated && (
            <Link to="/users" style={{ color: 'var(--accent)', textDecoration: 'none' }}>
              Usuarios
            </Link>
          )}
        </div>

        {isAuthenticated && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '15px' }}>
            <span>Hola, <strong>{user?.name || user?.username}</strong></span>
            {isAdmin && (
              <span style={{ color: 'var(--accent)', fontSize: '13px', fontFamily: 'var(--mono)' }}>
                [admin]
              </span>
            )}
            <button onClick={logout}>Cerrar sesión</button>
          </div>
        )}
      </nav>

      <Routes>
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/users" replace /> : <Login login={login} error={error} />}
        />
        <Route
          path="/users"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <UserList
                users={users}
                fetchUsers={fetchUsers}
                loading={loading}
                error={adminError}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users/:id"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <UserDetail token={token} />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to={isAuthenticated ? '/users' : '/login'} replace />} />
      </Routes>
    </BrowserRouter>
  )
}
