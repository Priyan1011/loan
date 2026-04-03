'use client'
import { useState } from 'react'
import Link from 'next/link'

const EMPLOYMENT_TYPES = ['Salaried', 'Self-employed', 'Business Owner', 'Freelancer', 'Other']
const LOAN_TYPES       = ['Home Loan', 'Personal Loan', 'Business Loan']
const DOCS = [
  { key: 'aadhar', label: 'Aadhaar Card',              required: true  },
  { key: 'pan',    label: 'PAN Card',                   required: true  },
  { key: 'salary', label: 'Salary Slips (3 months)',    required: false },
  { key: 'bank',   label: 'Bank Statement (6 months)',  required: false },
]

function Field({ label, type = 'text', placeholder, value, onChange, error, options }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>
        {label}
      </label>
      {options ? (
        <select value={value} onChange={onChange} style={{
          width: '100%', padding: '12px 16px', border: `2px solid ${error ? '#DC2626' : '#E5E7EB'}`,
          borderRadius: 8, fontSize: '0.95rem', color: '#1F2937', outline: 'none',
          background: '#fff', fontFamily: 'DM Sans, sans-serif',
        }}
          onFocus={e => e.target.style.borderColor = '#1A4FBA'}
          onBlur={e  => e.target.style.borderColor = error ? '#DC2626' : '#E5E7EB'}>
          <option value="">Select...</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} placeholder={placeholder} value={value} onChange={onChange} style={{
          width: '100%', padding: '12px 16px', border: `2px solid ${error ? '#DC2626' : '#E5E7EB'}`,
          borderRadius: 8, fontSize: '0.95rem', color: '#1F2937', outline: 'none',
          fontFamily: 'DM Sans, sans-serif',
        }}
          onFocus={e => e.target.style.borderColor = '#1A4FBA'}
          onBlur={e  => e.target.style.borderColor = error ? '#DC2626' : '#E5E7EB'} />
      )}
      {error && <div style={{ fontSize: '0.8rem', color: '#DC2626', marginTop: 4 }}>{error}</div>}
    </div>
  )
}

export default function ApplyPage() {
  const [step,      setStep]      = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [appId,     setAppId]     = useState('')
  const [uploads,   setUploads]   = useState({})
  const [errors,    setErrors]    = useState({})
  const [form,      setForm]      = useState({
    name: '', phone: '', city: '',
    income: '', employment: '', loanType: '', amount: '',
  })

  const upd = key => e => setForm(p => ({ ...p, [key]: e.target.value }))

  const validate = () => {
    const e = {}
    if (step === 1) {
      if (!form.name.trim()) e.name = 'Full name is required'
      if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid 10-digit mobile number'
      if (!form.city.trim()) e.city = 'City is required'
    }
    if (step === 2) {
      if (!form.income)     e.income     = 'Monthly income is required'
      if (!form.employment) e.employment = 'Please select employment type'
      if (!form.loanType)   e.loanType   = 'Please select a loan type'
      if (!form.amount)     e.amount     = 'Loan amount is required'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next   = () => { if (validate()) setStep(p => p + 1) }
  const back   = () => setStep(p => p - 1)
  const submit = () => {
    const id = 'APP' + Date.now().toString().slice(-6)
    setAppId(id)
    setSubmitted(true)
  }

  const toggleUpload = key => setUploads(p => ({ ...p, [key]: !p[key] }))

  /* ── Step circles ── */
  const StepCircle = ({ n }) => {
    const done   = step > n
    const active = step === n
    return (
      <div style={{
        width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '0.85rem', fontWeight: 700, flexShrink: 0, transition: '0.3s',
        background: done ? '#16A34A' : active ? '#1A4FBA' : '#E5E7EB',
        color:      done ? '#fff'    : active ? '#fff'    : '#6B7280',
        boxShadow:  active ? '0 0 0 4px #EFF4FF' : 'none',
      }}>
        {done ? '✓' : n}
      </div>
    )
  }

  if (submitted) return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, background: '#F9FAFB' }}>
      <div className="animate-pop-in" style={{ background: '#fff', borderRadius: 24, padding: '48px 40px', textAlign: 'center', maxWidth: 420, width: '100%', boxShadow: '0 8px 40px rgba(26,79,186,0.13)' }}>
        <div style={{ fontSize: '4rem', marginBottom: 16 }}>🎉</div>
        <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: '1.6rem', fontWeight: 800, color: '#111827', marginBottom: 8 }}>Application Submitted!</h2>
        <p style={{ color: '#6B7280', marginBottom: 24, lineHeight: 1.6 }}>
          Your loan application has been received. Our agent will contact you within 24 hours via phone or WhatsApp.
        </p>
        <div style={{ background: '#F5F8FF', borderRadius: 12, padding: 16, marginBottom: 24, textAlign: 'left' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>APPLICATION ID</div>
          <div style={{ fontFamily: 'Sora, sans-serif', fontSize: '1.4rem', fontWeight: 800, color: '#1A4FBA' }}>{appId}</div>
        </div>
        <div style={{ display: 'flex', gap: 12, flexDirection: 'column' }}>
          <Link href="/dashboard" style={{ padding: '12px 24px', background: '#1A4FBA', color: '#fff', borderRadius: 10, fontWeight: 700, textDecoration: 'none', textAlign: 'center' }}>
            Track My Application
          </Link>
          <button onClick={() => { setSubmitted(false); setStep(1); setForm({ name:'', phone:'', city:'', income:'', employment:'', loanType:'', amount:'' }); setUploads({}) }}
            style={{ padding: '12px 24px', background: '#F3F4F6', color: '#374151', borderRadius: 10, fontWeight: 600, border: 'none', cursor: 'pointer' }}>
            Submit Another
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div style={{ background: '#F9FAFB', minHeight: '100vh', padding: '40px 24px' }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: '1.8rem', fontWeight: 800, color: '#111827' }}>Loan Application</h1>
          <p style={{ color: '#6B7280', marginTop: 4 }}>Quick 3-step process — takes less than 3 minutes</p>
        </div>

        <div style={{ background: '#fff', borderRadius: 24, padding: 40, boxShadow: '0 8px 40px rgba(26,79,186,0.10)' }}>
          {/* Progress */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 12 }}>
              {[1, 2, 3].map((n, i) => (
                <div key={n} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                  <StepCircle n={n} />
                  {i < 2 && (
                    <div style={{ flex: 1, height: 3, background: step > n ? '#16A34A' : '#E5E7EB', transition: '0.3s' }} />
                  )}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              {['Basic Details', 'Financial Info', 'Documents'].map((l, i) => (
                <div key={l} style={{ fontSize: '0.75rem', fontWeight: step === i + 1 ? 700 : 500, color: step === i + 1 ? '#1A4FBA' : '#9CA3AF', width: '33%', textAlign: i === 0 ? 'left' : i === 2 ? 'right' : 'center' }}>
                  {l}
                </div>
              ))}
            </div>
          </div>

          {/* Step 1 */}
          {step === 1 && (
            <div>
              <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, marginBottom: 24, color: '#1F2937' }}>Personal Information</h3>
              <Field label="Full Name"     placeholder="Enter your full name"      value={form.name}  onChange={upd('name')}  error={errors.name} />
              <Field label="Phone Number"  placeholder="10-digit mobile number"    value={form.phone} onChange={upd('phone')} error={errors.phone} type="tel" />
              <Field label="City"          placeholder="Your current city"         value={form.city}  onChange={upd('city')}  error={errors.city} />
              <button onClick={next} style={{ width: '100%', padding: 14, background: '#1A4FBA', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', marginTop: 8 }}>
                Next: Financial Details &rarr;
              </button>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div>
              <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, marginBottom: 24, color: '#1F2937' }}>Financial Details</h3>
              <Field label="Monthly Income (Rs.)" placeholder="e.g. 50000"  value={form.income}      onChange={upd('income')}      error={errors.income}      type="number" />
              <Field label="Employment Type"                                  value={form.employment}  onChange={upd('employment')}  error={errors.employment}  options={EMPLOYMENT_TYPES} />
              <Field label="Loan Type"                                        value={form.loanType}    onChange={upd('loanType')}    error={errors.loanType}    options={LOAN_TYPES} />
              <Field label="Required Loan Amount (Rs.)" placeholder="e.g. 500000" value={form.amount} onChange={upd('amount')}    error={errors.amount}      type="number" />
              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <button onClick={back} style={{ flex: 1, padding: 14, background: '#F3F4F6', color: '#374151', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}>
                  &larr; Back
                </button>
                <button onClick={next} style={{ flex: 2, padding: 14, background: '#1A4FBA', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>
                  Next: Documents &rarr;
                </button>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div>
              <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, marginBottom: 8, color: '#1F2937' }}>Upload Documents</h3>
              <p style={{ color: '#6B7280', fontSize: '0.875rem', marginBottom: 20 }}>
                Upload clear scanned copies or photos. Click each card to simulate upload.
              </p>
              {DOCS.map(d => (
                <div key={d.key} style={{ marginBottom: 12 }}>
                  {uploads[d.key] ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: '#DCFCE7', border: '2px solid #16A34A', borderRadius: 8 }}>
                      <span style={{ fontSize: '1.3rem' }}>📄</span>
                      <div style={{ flex: 1, fontWeight: 600, fontSize: '0.875rem', color: '#16A34A' }}>{d.label}</div>
                      <span style={{ fontSize: '0.78rem', color: '#16A34A', fontWeight: 600 }}>✓ Uploaded</span>
                      <button onClick={() => toggleUpload(d.key)} style={{ background: 'none', border: 'none', color: '#9CA3AF', cursor: 'pointer', fontSize: '0.78rem' }}>Remove</button>
                    </div>
                  ) : (
                    <div onClick={() => toggleUpload(d.key)} style={{ border: '2px dashed #D1D5DB', borderRadius: 8, padding: '20px 16px', textAlign: 'center', cursor: 'pointer', transition: '0.2s' }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = '#1A4FBA'; e.currentTarget.style.background = '#F5F8FF' }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = '#D1D5DB'; e.currentTarget.style.background = 'transparent' }}>
                      <div style={{ fontSize: '1.5rem', marginBottom: 4 }}>📎</div>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#374151' }}>{d.label}</div>
                      <div style={{ fontSize: '0.78rem', color: '#9CA3AF', marginTop: 2 }}>Click to upload (PDF, JPG, PNG)</div>
                    </div>
                  )}
                </div>
              ))}
              <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                <button onClick={back} style={{ flex: 1, padding: 14, background: '#F3F4F6', color: '#374151', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}>
                  &larr; Back
                </button>
                <button onClick={submit} style={{ flex: 2, padding: 14, background: '#16A34A', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>
                  Submit Application ✓
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
