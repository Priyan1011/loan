'use client'
import { useState, useCallback } from 'react'

export function useToast() {
  const [toasts, setToasts] = useState([])

  const show = useCallback((msg, type = 'success') => {
    const id = Date.now()
    setToasts(p => [...p, { id, msg, type }])
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500)
  }, [])

  return { toasts, show }
}

export function ToastContainer({ toasts }) {
  const colors = { success: '#16A34A', error: '#DC2626', info: '#1A4FBA' }
  const icons  = { success: '✅', error: '❌', info: 'ℹ️' }

  return (
    <div style={{
      position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
      zIndex: 3000, display: 'flex', flexDirection: 'column', gap: 8,
      pointerEvents: 'none',
    }}>
      {toasts.map(t => (
        <div key={t.id} className="animate-slide-up" style={{
          padding: '12px 20px', borderRadius: 12,
          background: colors[t.type] || colors.info,
          color: '#fff', fontSize: '0.875rem', fontWeight: 500,
          boxShadow: '0 4px 24px rgba(0,0,0,0.15)',
          display: 'flex', alignItems: 'center', gap: 8,
          pointerEvents: 'all', whiteSpace: 'nowrap',
        }}>
          {icons[t.type]} {t.msg}
        </div>
      ))}
    </div>
  )
}
