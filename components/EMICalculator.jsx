'use client'
import { useState } from 'react'

function fmt(n) {
  return 'Rs.' + Math.round(n).toLocaleString('en-IN')
}

export default function EMICalculator() {
  const [amount,  setAmount]  = useState(500000)
  const [rate,    setRate]    = useState(10.5)
  const [tenure,  setTenure]  = useState(24)

  const r   = rate / 100 / 12
  const emi = r === 0
    ? amount / tenure
    : Math.round(amount * r * Math.pow(1 + r, tenure) / (Math.pow(1 + r, tenure) - 1))
  const total    = emi * tenure
  const interest = total - amount

  const fields = [
    { label: 'Loan Amount (Rs.)', value: amount, set: setAmount, min: 1000,   max: 10000000, step: 10000 },
    { label: 'Interest Rate (%)', value: rate,   set: setRate,   min: 1,      max: 30,       step: 0.1   },
    { label: 'Tenure (Months)',   value: tenure, set: setTenure, min: 1,      max: 360,      step: 1     },
  ]

  return (
    <div style={{
      background: '#fff', borderRadius: 24, padding: 40,
      boxShadow: '0 8px 40px rgba(26,79,186,0.13)',
      maxWidth: 700, margin: '0 auto',
    }}>
      {/* Inputs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, marginBottom: 32 }}
        className="emi-inputs">
        {fields.map(f => (
          <div key={f.label}>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#6B7280', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {f.label}
            </label>
            <input
              type="number"
              value={f.value}
              min={f.min} max={f.max} step={f.step}
              onChange={e => f.set(parseFloat(e.target.value) || 0)}
              style={{
                width: '100%', padding: '12px 14px',
                border: '2px solid #E5E7EB', borderRadius: 8,
                fontSize: '1rem', fontWeight: 700, color: '#1F2937',
                outline: 'none', transition: '0.2s',
                fontFamily: 'DM Sans, sans-serif',
              }}
              onFocus={e => e.target.style.borderColor = '#1A4FBA'}
              onBlur={e  => e.target.style.borderColor = '#E5E7EB'}
            />
          </div>
        ))}
      </div>

      {/* Results */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, background: '#F5F8FF', borderRadius: 16, padding: 24 }}
        className="emi-results">
        {[
          { label: 'Monthly EMI',    value: fmt(emi),      highlight: true  },
          { label: 'Total Interest', value: fmt(interest), highlight: false },
          { label: 'Total Payment',  value: fmt(total),    highlight: false },
        ].map(r => (
          <div key={r.label} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>
              {r.label}
            </div>
            <div style={{ fontFamily: 'Sora, sans-serif', fontSize: '1.4rem', fontWeight: 800, color: r.highlight ? '#16A34A' : '#0F3591' }}>
              {r.value}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 600px) {
          .emi-inputs  { grid-template-columns: 1fr !important; }
          .emi-results { grid-template-columns: 1fr !important; gap: 12px !important; }
        }
      `}</style>
    </div>
  )
}
