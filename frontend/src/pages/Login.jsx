import { useState } from 'react'

export default function Login({ login, error }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    await login(username, password)
  }

  return (
    <div style={{ maxWidth: '360px', margin: '60px auto', padding: '0 24px', textAlign: 'left' }}>
      <h1 style={{ textAlign: 'center' }}>Iniciar Sesión</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '16px' }}>
          <label>Usuario</label><br />
          <input
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', marginTop: '4px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid var(--border)' }}
          />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label>Contraseña</label><br />
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', marginTop: '4px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid var(--border)' }}
          />
        </div>
        {error && <p style={{ color: 'red', margin: '0 0 12px' }}>{error}</p>}
        <button type="submit" style={{ width: '100%', padding: '10px', borderRadius: '4px', cursor: 'pointer' }}>
          Entrar
        </button>
      </form>
    </div>
  )
}
