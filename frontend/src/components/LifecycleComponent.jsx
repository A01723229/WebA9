import { useEffect, useState } from 'react'

export default function LifecycleComponent({ title }) {
  const [count, setCount] = useState(0)

  // Se ejecuta una sola vez al montar el componente
  useEffect(() => {
    console.log('🟢 LifecycleComponent MONTADO')
    return () => {
      console.log('🔴 LifecycleComponent DESMONTADO')
    }
  }, [])

  // Se ejecuta cada vez que "count" cambia (actualización)
  useEffect(() => {
    if (count === 0) return
    console.log(`🔵 LifecycleComponent ACTUALIZADO — count: ${count}`)
  }, [count])

  return (
    <div style={{
      border: '1px solid var(--border)',
      borderRadius: '8px',
      padding: '16px',
      margin: '16px 0',
      textAlign: 'left',
    }}>
      <h3 style={{ margin: '0 0 8px' }}>{title || 'Componente de Ciclo de Vida'}</h3>
      <p style={{ fontSize: '14px', color: 'var(--text)', margin: '0 0 12px' }}>
        Abre la consola del navegador (F12) para ver los eventos: montado, actualizado y desmontado.
      </p>
      <p>Contador: <strong>{count}</strong></p>
      <button onClick={() => setCount(c => c + 1)}>Incrementar</button>
    </div>
  )
}
