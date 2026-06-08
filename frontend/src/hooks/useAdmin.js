import { useState, useCallback } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export function useAdmin(token, user) {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [adminError, setAdminError] = useState('')

  const isAdmin = user?.role === 'admin'

  const fetchUsers = useCallback(async () => {
    if (!token) return
    setLoading(true)
    setAdminError('')
    try {
      const res = await fetch(`${API_URL}/users`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      setUsers(Array.isArray(data) ? data : [])
    } catch {
      setAdminError('Error al cargar usuarios')
    } finally {
      setLoading(false)
    }
  }, [token])

  return { isAdmin, users, loading, adminError, fetchUsers }
}
