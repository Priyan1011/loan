'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { label: 'Home',       href: '/' },
  { label: 'Apply',      href: '/apply' },
  { label: 'EMI Calc',   href: '/emi' },
  { label: 'My Loans',   href: '/dashboard' },
  { label: 'Admin',      href: '/admin' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid #E5E7EB', height: 64,
      display: 'flex', alignItems: 'center', padding: '0 24px', gap: 16,
      boxShadow: '0 2px 12px rgba(26,79,186,0.07)',
    }}>
      {/* Brand */}
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.3rem', textDecoration: 'none' }}>
        <span style={{ color: '#0F3591' }}>Swift</span>
        <span style={{ color: '#22C55E' }}>Loan</span>
        <span style={{ width: 8, height: 8, background: '#22C55E', borderRadius: '50%', display: 'inline-block', marginLeft: 2, marginBottom: 8 }} />
      </Link>

      {/* Desktop links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 'auto' }} className="desktop-nav">
        {links.map(l => (
          <Link key={l.href} href={l.href} style={{
            padding: '8px 14px', borderRadius: 8, fontSize: '0.875rem', fontWeight: 500,
            color: pathname === l.href ? '#1A4FBA' : '#4B5563',
            background: pathname === l.href ? '#EFF4FF' : 'transparent',
            textDecoration: 'none', transition: '0.2s',
          }}>
            {l.label}
          </Link>
        ))}
        <Link href="/apply" style={{
          padding: '8px 20px', background: '#1A4FBA', color: '#fff',
          borderRadius: 8, fontSize: '0.875rem', fontWeight: 600,
          textDecoration: 'none', marginLeft: 8,
        }}>
          Apply Now
        </Link>
      </div>

      {/* Mobile toggle */}
      <button onClick={() => setOpen(p => !p)} style={{
        display: 'none', background: 'none', border: 'none',
        fontSize: '1.5rem', cursor: 'pointer', marginLeft: 'auto', color: '#374151',
      }} className="mobile-toggle">
        {open ? '✕' : '☰'}
      </button>

      {/* Mobile menu */}
      {open && (
        <div style={{
          position: 'fixed', top: 64, left: 0, right: 0,
          background: '#fff', borderBottom: '1px solid #E5E7EB',
          padding: 16, display: 'flex', flexDirection: 'column', gap: 4,
          boxShadow: '0 8px 24px rgba(0,0,0,0.08)', zIndex: 999,
        }}>
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
              padding: '12px 16px', borderRadius: 8, fontSize: '0.9rem', fontWeight: 500,
              color: pathname === l.href ? '#1A4FBA' : '#374151',
              background: pathname === l.href ? '#EFF4FF' : 'transparent',
              textDecoration: 'none',
            }}>
              {l.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
