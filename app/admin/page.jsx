'use client'
import { useState } from 'react'
import { useToast, ToastContainer } from '../../components/Toast'
import Toggle from '../../components/Toggle'

const AGENTS = ['Raj', 'Meena', 'Amit', 'Sunita']

const INITIAL_APPS = [
  { id: 'APP001', name: 'Ramesh Kumar', phone: '98765 43210', city: 'Chennai',   loanType: 'Home Loan',     amount: 'Rs.25,00,000', income: 'Rs.75,000',  employment: 'Salaried',      status: 'approved',   agent: 'Raj',   notes: 'Documents verified. Approved.' },
  { id: 'APP002', name: 'Priya Sharma', phone: '87654 32109', city: 'Mumbai',    loanType: 'Personal Loan', amount: 'Rs.5,00,000',  income: 'Rs.45,000',  employment: 'Self-employed', status: 'processing', agent: 'Raj',   notes: 'Waiting for salary slips.' },
  { id: 'APP003', name: 'Arun Patel',   phone: '76543 21098', city: 'Ahmedabad', loanType: 'Business Loan', amount: 'Rs.15,00,000', income: 'Rs.1,20,000',employment: 'Business Owner',status: 'pending',    agent: 'Meena', notes: '' },
  { id: 'APP004', name: 'Lakshmi Devi', phone: '65432 10987', city: 'Hyderabad', loanType: 'Home Loan',     amount: 'Rs.40,00,000', income: 'Rs.90,000',  employment: 'Salaried',      status: 'pending',    agent: 'Raj',   notes: 'New lead from website.' },
  { id: 'APP005', name: 'Suresh Menon', phone: '54321 09876', city: 'Bangalore', loanType: 'Personal Loan', amount: 'Rs.3,00,000',  income: 'Rs.35,000',  employment: 'Salaried',      status: 'rejected',   agent: 'Meena', notes: 'Low CIBIL score.' },
  { id: 'APP006', name: 'Deepa Nair',   phone: '43210 98765', city: 'Kochi',     loanType: 'Business Loan', amount: 'Rs.8,00,000',  income: 'Rs.60,000',  employment: 'Self-employed', status: 'processing', agent: 'Raj',   notes: 'Business plan reviewed.' },
]

const STATUS_COLORS = {
  pending:    { bg: '#FEF3C7', text: '#D97706' },
  processing: { bg: '#EFF4FF', text: '#1A4FBA' },
  approved:   { bg: '#DCFCE7', text: '#16A34A' },
  rejected:   { bg: '#FEE2E2', text: '#DC2626' },
}

const SIDE_NAV = [
  { id: 'applications', icon: '📋', label: 'All Applications' },
  { id: 'analytics',    icon: '📊', label: 'Analytics'        },
  { id: 'settings',     icon: '⚙️',  label: 'Settings'        },
]

export default function AdminPage() {
  const [apps,     setApps]     = useState(INITIAL_APPS)
  const [tab,      setTab]      = useState('applications')
  const [filter,   setFilter]   = useState('all')
  const [search,   setSearch]   = useState('')
  const [selected, setSelected] = useState(null)
  const [noteVal,  setNoteVal]  = useState('')
  const { toasts, show }        = useToast()

  const filtered = apps.filter(a =>
    (filter === 'all' || a.status === filter) &&
    (search === '' || a.name.toLowerCase().includes(search.toLowerCase()) || a.phone.includes(search))
  )

  const updateField = (id, key, val) => setApps(p => p.map(a => a.id === id ? { ...a, [key]: val } : a))

  const counts = {
    all:        apps.length,
    pending:    apps.filter(a => a.status === 'pending').length,
    processing: apps.filter(a => a.status === 'processing').length,
    approved:   apps.filter(a => a.status === 'approved').length,
    rejected:   apps.filter(a => a.status === 'rejected').length,
  }

  const openModal = app => { setSelected(app); setNoteVal(app.notes) }

  const SideItem = ({ item }) => (
    <button onClick={() => setTab(item.id)} style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '10px 20px', width: '100%', border: 'none', textAlign: 'left',
      borderLeft: `3px solid ${tab === item.id ? '#1A4FBA' : 'transparent'}`,
      background: tab === item.id ? '#EFF4FF' : 'transparent',
      color: tab === item.id ? '#1A4FBA' : '#4B5563',
      fontWeight: tab === item.id ? 700 : 500, fontSize: '0.875rem',
      cursor: 'pointer', transition: '0.2s', fontFamily: 'DM Sans, sans-serif',
    }}>
      <span>{item.icon}</span>{item.label}
    </button>
  )

  const StatusSelect = ({ app }) => (
    <select value={app.status}
      onChange={e => { updateField(app.id, 'status', e.target.value); show('Status updated to ' + e.target.value, 'success') }}
      style={{ padding: '5px 10px', border: '1.5px solid #E5E7EB', borderRadius: 6, fontSize: '0.8rem', fontWeight: 600, outline: 'none', cursor: 'pointer', background: '#fff', color: '#374151', fontFamily: 'DM Sans, sans-serif' }}>
      {['pending', 'processing', 'approved', 'rejected'].map(s => (
        <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
      ))}
    </select>
  )

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 64px)' }}>
      {/* Sidebar */}
      <div style={{ width: 240, background: '#fff', borderRight: '1px solid #E5E7EB', padding: '24px 0', flexShrink: 0 }} className="admin-sidebar">
        <div style={{ padding: '0 20px 16px', borderBottom: '1px solid #F3F4F6', marginBottom: 8 }}>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1F2937' }}>Raj Kumar</div>
          <div style={{ fontSize: '0.75rem', color: '#1A4FBA', marginTop: 2, fontWeight: 600 }}>Loan Agent</div>
        </div>
        <div style={{ padding: '8px 16px', fontSize: '0.7rem', fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Panel</div>
        {SIDE_NAV.map(item => <SideItem key={item.id} item={item} />)}
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: 32, overflowY: 'auto', background: '#F9FAFB' }}>

        {/* APPLICATIONS */}
        {tab === 'applications' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
              <div>
                <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.4rem' }}>Applications</h2>
                <p style={{ color: '#6B7280', fontSize: '0.875rem', marginTop: 2 }}>Manage and track all loan applications</p>
              </div>
              <button onClick={() => show('Export initiated — CSV ready shortly', 'success')}
                style={{ padding: '10px 20px', background: '#1A4FBA', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer' }}>
                ↓ Export CSV
              </button>
            </div>

            {/* Stat cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }} className="stat-cards">
              {[
                { icon: '📥', bg: '#EFF4FF', val: counts.all,        label: 'Total Applications' },
                { icon: '⏳', bg: '#FEF3C7', val: counts.pending,    label: 'Pending'            },
                { icon: '🔄', bg: '#EFF4FF', val: counts.processing, label: 'Processing'         },
                { icon: '✅', bg: '#DCFCE7', val: counts.approved,   label: 'Approved'           },
              ].map(s => (
                <div key={s.label} style={{ background: '#fff', borderRadius: 16, padding: 20, boxShadow: '0 2px 8px rgba(26,79,186,0.07)', display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>{s.icon}</div>
                  <div>
                    <div style={{ fontFamily: 'Sora, sans-serif', fontSize: '1.5rem', fontWeight: 800, color: '#111827', lineHeight: 1 }}>{s.val}</div>
                    <div style={{ fontSize: '0.8rem', color: '#6B7280', marginTop: 2 }}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Table */}
            <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px rgba(26,79,186,0.07)', overflow: 'hidden' }}>
              {/* Toolbar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px', borderBottom: '1px solid #F3F4F6', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: 4 }}>
                  {['all', 'pending', 'processing', 'approved', 'rejected'].map(f => (
                    <button key={f} onClick={() => setFilter(f)} style={{
                      padding: '6px 14px', borderRadius: 99, fontSize: '0.8rem', fontWeight: 600,
                      border: 'none', cursor: 'pointer', transition: '0.2s',
                      background: filter === f ? '#EFF4FF' : 'transparent',
                      color:      filter === f ? '#1A4FBA' : '#6B7280',
                    }}>
                      {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                  ))}
                </div>
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or phone..."
                  style={{ marginLeft: 'auto', padding: '8px 14px', border: '1.5px solid #E5E7EB', borderRadius: 8, fontSize: '0.85rem', outline: 'none', minWidth: 200, fontFamily: 'DM Sans, sans-serif' }}
                  onFocus={e => e.target.style.borderColor = '#1A4FBA'}
                  onBlur={e  => e.target.style.borderColor = '#E5E7EB'} />
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      {['ID', 'Name', 'Phone', 'Loan Type', 'Amount', 'Status', 'Agent', 'Actions'].map(h => (
                        <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.75rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(a => (
                      <tr key={a.id} style={{ borderBottom: '1px solid #F3F4F6', transition: '0.15s' }}
                        onMouseEnter={e => e.currentTarget.style.background = '#F5F8FF'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                        <td style={{ padding: '14px 16px', fontSize: '0.78rem', color: '#6B7280', fontFamily: 'monospace' }}>{a.id}</td>
                        <td style={{ padding: '14px 16px', fontWeight: 600, color: '#1F2937', fontSize: '0.875rem' }}>{a.name}</td>
                        <td style={{ padding: '14px 16px', fontSize: '0.875rem', color: '#374151' }}>{a.phone}</td>
                        <td style={{ padding: '14px 16px' }}>
                          <span style={{ padding: '3px 10px', background: '#EFF4FF', color: '#1A4FBA', borderRadius: 6, fontSize: '0.78rem', fontWeight: 600 }}>{a.loanType}</span>
                        </td>
                        <td style={{ padding: '14px 16px', fontWeight: 600, fontSize: '0.875rem' }}>{a.amount}</td>
                        <td style={{ padding: '14px 16px' }}>
                          <StatusSelect app={a} />
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <select value={a.agent}
                            onChange={e => { updateField(a.id, 'agent', e.target.value); show('Agent changed to ' + e.target.value, 'success') }}
                            style={{ padding: '5px 10px', border: '1.5px solid #E5E7EB', borderRadius: 6, fontSize: '0.8rem', outline: 'none', cursor: 'pointer', background: '#fff', fontFamily: 'DM Sans, sans-serif' }}>
                            {AGENTS.map(ag => <option key={ag} value={ag}>{ag}</option>)}
                          </select>
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <button onClick={() => openModal(a)}
                            style={{ padding: '5px 12px', background: '#EFF4FF', color: '#1A4FBA', border: 'none', borderRadius: 6, fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer' }}>
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filtered.length === 0 && (
                  <div style={{ padding: 40, textAlign: 'center', color: '#9CA3AF' }}>
                    <div style={{ fontSize: '2rem', marginBottom: 8 }}>📭</div>
                    No applications found
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ANALYTICS */}
        {tab === 'analytics' && (
          <div>
            <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.4rem', marginBottom: 24 }}>Analytics</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="analytics-grid">
              {/* Status breakdown */}
              <div style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 2px 8px rgba(26,79,186,0.07)' }}>
                <div style={{ fontWeight: 700, marginBottom: 20, color: '#1F2937' }}>Applications by Status</div>
                {[
                  { s: 'approved',   color: '#16A34A' },
                  { s: 'processing', color: '#1A4FBA' },
                  { s: 'pending',    color: '#D97706' },
                  { s: 'rejected',   color: '#DC2626' },
                ].map(({ s, color }) => {
                  const cnt = apps.filter(a => a.status === s).length
                  const pct = Math.round(cnt / apps.length * 100)
                  return (
                    <div key={s} style={{ marginBottom: 14 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: 5 }}>
                        <span style={{ fontWeight: 600, textTransform: 'capitalize' }}>{s}</span>
                        <span style={{ color: '#6B7280' }}>{cnt} ({pct}%)</span>
                      </div>
                      <div style={{ height: 8, background: '#F3F4F6', borderRadius: 99, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 99 }} />
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Loan type */}
              <div style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 2px 8px rgba(26,79,186,0.07)' }}>
                <div style={{ fontWeight: 700, marginBottom: 20, color: '#1F2937' }}>Loan Type Distribution</div>
                {['Home Loan', 'Personal Loan', 'Business Loan'].map(t => {
                  const cnt = apps.filter(a => a.loanType === t).length
                  const pct = Math.round(cnt / apps.length * 100)
                  return (
                    <div key={t} style={{ marginBottom: 14 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: 5 }}>
                        <span style={{ fontWeight: 600 }}>{t}</span>
                        <span style={{ color: '#6B7280' }}>{cnt}</span>
                      </div>
                      <div style={{ height: 8, background: '#F3F4F6', borderRadius: 99, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${pct}%`, background: '#1A4FBA', borderRadius: 99 }} />
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Agent leaderboard */}
              <div style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 2px 8px rgba(26,79,186,0.07)', gridColumn: '1/-1' }}>
                <div style={{ fontWeight: 700, marginBottom: 20, color: '#1F2937' }}>Agent Leaderboard</div>
                {AGENTS.map(ag => {
                  const total    = apps.filter(a => a.agent === ag).length
                  const approved = apps.filter(a => a.agent === ag && a.status === 'approved').length
                  return (
                    <div key={ag} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 0', borderBottom: '1px solid #F3F4F6' }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#EFF4FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.85rem', color: '#1A4FBA', flexShrink: 0 }}>
                        {ag[0]}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1F2937' }}>{ag}</div>
                        <div style={{ fontSize: '0.78rem', color: '#6B7280', marginTop: 2 }}>{total} applications &middot; {approved} approved</div>
                      </div>
                      <span style={{ padding: '4px 12px', background: '#DCFCE7', color: '#16A34A', borderRadius: 99, fontSize: '0.78rem', fontWeight: 700 }}>
                        {approved} Approved
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
            <style>{`@media(max-width:700px){.analytics-grid{grid-template-columns:1fr !important}}`}</style>
          </div>
        )}

        {/* SETTINGS */}
        {tab === 'settings' && (
          <div style={{ maxWidth: 560 }}>
            <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.4rem', marginBottom: 24 }}>Notification Settings</h2>
            {[
              { label: 'SMS Updates to Customers',  desc: 'Auto SMS on status changes',        defaultOn: true  },
              { label: 'Email Notifications',        desc: 'Email on approval / rejection',     defaultOn: true  },
              { label: 'WhatsApp Alerts',            desc: 'Send WhatsApp messages via API',    defaultOn: false },
              { label: 'Agent Email Digest',         desc: 'Daily summary email to all agents', defaultOn: false },
            ].map(s => (
              <div key={s.label} style={{ background: '#fff', borderRadius: 12, padding: '16px 20px', marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 2px 8px rgba(26,79,186,0.06)' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1F2937' }}>📣 {s.label}</div>
                  <div style={{ fontSize: '0.8rem', color: '#6B7280', marginTop: 2 }}>{s.desc}</div>
                </div>
                <Toggle defaultOn={s.defaultOn} onToggle={v => show(s.label + ' ' + (v ? 'enabled' : 'disabled'), v ? 'success' : 'error')} />
              </div>
            ))}

            <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: '1rem', marginTop: 28, marginBottom: 14, color: '#1F2937' }}>SMS Preview</h3>
            <div style={{ background: '#111827', borderRadius: 16, padding: 20 }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#4ade80', marginBottom: 8 }}>📱 SMS PREVIEW</div>
              <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.6 }}>
                "Dear Ramesh, your loan application APP234567 has been approved! Amount: Rs.25,00,000. Our agent Raj will contact you shortly. - SwiftLoan"
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}
          onClick={() => setSelected(null)}>
          <div className="animate-pop-in" style={{ background: '#fff', borderRadius: 24, padding: 36, maxWidth: 500, width: '100%', maxHeight: '90vh', overflowY: 'auto' }}
            onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <div style={{ fontFamily: 'Sora, sans-serif', fontSize: '1.2rem', fontWeight: 800, color: '#111827' }}>{selected.name}</div>
              <button onClick={() => setSelected(null)} style={{ background: '#F3F4F6', border: 'none', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', fontSize: '1rem', color: '#6B7280' }}>✕</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
              {[['App ID', selected.id], ['Phone', selected.phone], ['City', selected.city], ['Loan Type', selected.loanType], ['Amount', selected.amount], ['Income', selected.income], ['Employment', selected.employment], ['Agent', selected.agent]].map(([k, v]) => (
                <div key={k} style={{ padding: '10px 14px', background: '#F9FAFB', borderRadius: 8 }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>{k}</div>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1F2937' }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#4B5563', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Agent Notes</label>
              <textarea value={noteVal} onChange={e => setNoteVal(e.target.value)}
                style={{ width: '100%', padding: '10px 14px', border: '2px solid #E5E7EB', borderRadius: 8, fontSize: '0.875rem', resize: 'vertical', minHeight: 80, outline: 'none', fontFamily: 'DM Sans, sans-serif' }} />
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <select value={selected.status}
                onChange={e => setSelected(p => ({ ...p, status: e.target.value }))}
                style={{ flex: 1, padding: '10px 14px', border: '1.5px solid #E5E7EB', borderRadius: 8, fontSize: '0.875rem', outline: 'none', fontFamily: 'DM Sans, sans-serif' }}>
                {['pending', 'processing', 'approved', 'rejected'].map(s => (
                  <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
              <button onClick={() => {
                updateField(selected.id, 'status', selected.status)
                updateField(selected.id, 'notes', noteVal)
                setSelected(null)
                show('Application updated successfully', 'success')
              }} style={{ padding: '10px 20px', background: '#1A4FBA', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      <ToastContainer toasts={toasts} />

      <style>{`
        @media (max-width: 768px) { .admin-sidebar { display: none; } }
        @media (max-width: 900px) { .stat-cards { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 500px) { .stat-cards { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  )
}
