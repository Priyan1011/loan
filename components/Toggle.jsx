'use client'
import { useState } from 'react'

export default function Toggle({ defaultOn = false, onToggle }) {
  const [on, setOn] = useState(defaultOn)

  const handleClick = () => {
    const next = !on
    setOn(next)
    onToggle && onToggle(next)
  }

  return (
    <div onClick={handleClick} style={{
      width: 44, height: 24, borderRadius: 99,
      background: on ? '#16A34A' : '#D1D5DB',
      position: 'relative', cursor: 'pointer',
      transition: 'background 0.3s', flexShrink: 0,
    }}>
      <div style={{
        position: 'absolute', top: 3,
        left: on ? 23 : 3, width: 18, height: 18,
        borderRadius: '50%', background: '#fff',
        transition: 'left 0.3s',
        boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
      }} />
    </div>
  )
}
