'use client'
import { useState } from 'react'
import { useToast, ToastContainer } from '../../components/Toast'
import Link from 'next/link'

const APP = {
  id: 'APP234567', loanType: 'Home Loan', amount: 'Rs.25,00,000',
  status: 'processing', date: '15 Mar 2026', agent: 'Raj Kumar',
}

const TIMELINE = [
  { done: true,  active: false, label: 'Application Submitted', date: '15 Mar 2026', desc: 'Your application was received successfully.' },
  { done: true,  active: false, label: 'Document Verification', date: '16 Mar 2026', desc: 'All documents reviewed and verified.' },
  { done: false, active: true,  label: 'Credit Assessment',     date: 'In Progress', desc: 'Your credit profile is being evaluated.' },
  { done: false, active: false, label: 'Loan Approval',         date: 'Expected 22 Mar', desc: 'Final approval from the lending team.' },
  { done: false, active: false, label: 'Disbursal',             date: 'Expected 25 Mar', desc: 'Amount will be credited to your account.' },
]

const DOCS = [
  { key: 'aadhar', label: 'Aadhaar Card',           defaultUploaded: true  },
  { key: 'pan',    label: 'PAN Card',                defaultUploaded: true  },
  { key: 'salary', label: 'Salary Slips',            defaultUploaded: false },
  { key: 'bank',   label: 'Bank Statement',          defaultUploaded: false },
]

const NAV = [
  { id: 'overview',   icon: '📊', label: 'Overview'      },
  { id: 'status',     icon: '📋', label: 'Loan Status'   },
  { id: 'documents',  icon: '📁', label: 'Documents'     },
  { id: 'support',    icon: '💬', label: 'Support'       },
]

export default function DashboardPage() {
  const [tab,    setTab]    = useState('overview')
  const [docs,   setDocs]   = useState(Object.fromEntries(DOCS.map(d => [d.key, d.defaultUploaded])))
  const { toasts, show }    = useToast()

  const statusColor  = { pending: '#D97706', processing: '#1A4FBA', approved: '#16A34A', rejected: '#DC2626' }
  const statusBg     = { pending: '#FEF3C7', processing: '#EFF4FF', approved: '#DCFCE7', rejected: '#FEE2E2' }
  const statusLabel  = { pending: 'Pending', processing: 'Processing', approved: 'Approved', rejected: 'Rejected' }

  const SideItem = ({ item }) => (
    <button onClick={() => setTab(item.id)} style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '10px 20px', width: '100%', border: 'none',
      borderLeft: `3px solid ${tab === item.id ? '#1A4FBA' : 'transparent'}`,
      background: tab === item.id ? '#EFF4FF' : 'transparent',
      color: tab === item.id ? '#1A4FBA' : '#4B5563',
      fontWeight: tab === item.id ? 700 : 500, fontSize: '0.875rem',
      cursor: 'pointer', textAlign: 'left', transition: '0.2s',
      fontFamily: 'DM Sans, sans-serif',
    }}>
      <span>{item.icon}</span> {item.label}
    </button>
  )

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 64px)' }}>
      {/* Sidebar */}
      <div style={{ width: 240, background: '#fff', borderRight: '1px solid #E5E7EB', padding: '24px 0', flexShrink: 0 }} className="dash-sidebar">
        <div style={{ padding: '0 20px 16px', borderBottom: '1px solid #F3F4F6', marginBottom: 8 }}>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1F2937' }}>Ramesh Kumar</div>
          <div style={{ fontSize: '0.75rem', color: '#1A4FBA', marginTop: 2, fontWeight: 600 }}>{APP.id}</div>
        </div>
        <div style={{ padding: '8px 16px', fontSize: '0.7rem', fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Menu</div>
        {NAV.map(item => <SideItem key={item.id} item={item} />)}
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: 32, overflowY: 'auto', background: '#F9FAFB' }}>

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div>
            <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.4rem', marginBottom: 4 }}>Welcome back 👋</h2>
            <p style={{ color: '#6B7280', marginBottom: 24, fontSize: '0.9rem' }}>Here is your loan application summary.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }} className="overview-grid">
              {[
                ['Loan Type',        '🏠 ' + APP.loanType],
                ['Loan Amount',      APP.amount],
                ['Application Date', APP.date],
                ['Assigned Agent',   '👤 ' + APP.agent],
              ].map(([k, v]) => (
                <div key={k} style={{ background: '#fff', borderRadius: 12, padding: 20, boxShadow: '0 2px 8px rgba(26,79,186,0.07)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>{k}</div>
                  <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#111827' }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 8px rgba(26,79,186,0.07)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#1F2937' }}>Application Status</div>
                <span style={{ padding: '4px 12px', borderRadius: 99, fontSize: '0.78rem', fontWeight: 700, background: statusBg[APP.status], color: statusColor[APP.status] }}>
                  {statusLabel[APP.status]}
                </span>
              </div>
              <div style={{ height: 8, background: '#E5E7EB', borderRadius: 99, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: '60%', background: 'linear-gradient(90deg, #1A4FBA, #22C55E)', borderRadius: 99 }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                {['Submitted', 'Verifying', 'In Review', 'Approved'].map(s => (
                  <div key={s} style={{ fontSize: '0.72rem', color: '#9CA3AF' }}>{s}</div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STATUS TIMELINE */}
        {tab === 'status' && (
          <div>
            <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.4rem', marginBottom: 24 }}>Application Timeline</h2>
            <div style={{ background: '#fff', borderRadius: 16, padding: 28, boxShadow: '0 2px 8px rgba(26,79,186,0.07)' }}>
              <div className="timeline">
                {TIMELINE.map((t, i) => (
                  <div key={i} style={{ position: 'relative', marginBottom: 28 }}>
                    <div className={`tl-dot ${t.done ? 'done' : t.active ? 'active' : ''}`} />
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>{t.label}</div>
                    <div style={{ fontWeight: 600, color: t.active ? '#1A4FBA' : t.done ? '#16A34A' : '#9CA3AF', fontSize: '0.9rem', marginBottom: 2 }}>{t.desc}</div>
                    <div style={{ fontSize: '0.78rem', color: '#9CA3AF' }}>{t.date}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* DOCUMENTS */}
        {tab === 'documents' && (
          <div>
            <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.4rem', marginBottom: 24 }}>Your Documents</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="doc-grid">
              {DOCS.map(d => (
                <div key={d.key} style={{
                  background: docs[d.key] ? '#DCFCE7' : '#fff',
                  border: `2px solid ${docs[d.key] ? '#16A34A' : '#E5E7EB'}`,
                  borderRadius: 12, padding: 20,
                  display: 'flex', alignItems: 'center', gap: 14, transition: '0.2s',
                }}>
                  <div style={{ fontSize: '1.8rem' }}>{docs[d.key] ? '📄' : '📂'}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1F2937' }}>{d.label}</div>
                    <div style={{ fontSize: '0.78rem', color: docs[d.key] ? '#16A34A' : '#6B7280', marginTop: 2 }}>
                      {docs[d.key] ? 'Uploaded ✓' : 'Not uploaded'}
                    </div>
                  </div>
                  <button onClick={() => {
                    const next = !docs[d.key]
                    setDocs(p => ({ ...p, [d.key]: next }))
                    show(d.label + (next ? ' uploaded' : ' removed'), next ? 'success' : 'error')
                  }} style={{
                    padding: '6px 14px', borderRadius: 8, fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
                    border: `1.5px solid ${docs[d.key] ? '#16A34A' : '#1A4FBA'}`,
                    background: docs[d.key] ? '#DCFCE7' : 'transparent',
                    color: docs[d.key] ? '#16A34A' : '#1A4FBA',
                  }}>
                    {docs[d.key] ? 'Remove' : 'Upload'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUPPORT */}
        {tab === 'support' && (
          <div>
            <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.4rem', marginBottom: 24 }}>Contact Support</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="support-grid">
              {[
                { icon: '📱', title: 'WhatsApp Chat', desc: 'Instant help from our agents', color: '#22C55E', label: 'Chat Now' },
                { icon: '📞', title: 'Call Us',        desc: '+91 98765 43210',             color: '#1A4FBA', label: 'Call Now' },
                { icon: '📧', title: 'Email Support',  desc: 'support@swiftloan.in',        color: '#D97706', label: 'Send Email' },
                { icon: '📍', title: 'Visit Office',   desc: 'Chennai, Tamil Nadu',         color: '#8B5CF6', label: 'Get Directions' },
              ].map(s => (
                <div key={s.title} style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 2px 8px rgba(26,79,186,0.07)', cursor: 'pointer' }}>
                  <div style={{ fontSize: '1.8rem', marginBottom: 10 }}>{s.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#1F2937', marginBottom: 4 }}>{s.title}</div>
                  <div style={{ fontSize: '0.85rem', color: '#6B7280', marginBottom: 16 }}>{s.desc}</div>
                  <button onClick={() => show(s.title + ' — feature coming soon!', 'info')}
                    style={{ padding: '8px 16px', background: s.color, color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer' }}>
                    {s.label}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <ToastContainer toasts={toasts} />

      <style>{`
        @media (max-width: 768px) { .dash-sidebar { display: none; } }
        @media (max-width: 600px) {
          .overview-grid { grid-template-columns: 1fr !important; }
          .doc-grid      { grid-template-columns: 1fr !important; }
          .support-grid  { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
