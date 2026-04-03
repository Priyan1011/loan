'use client'
import Link from 'next/link'

export default function Footer() {
  const cols = [
    {
      title: 'Products',
      links: ['Home Loan', 'Personal Loan', 'Business Loan', 'Loan Against Property'],
    },
    {
      title: 'Company',
      links: ['About Us', 'Our Team', 'Careers', 'Blog', 'Contact Us'],
    },
    {
      title: 'Resources',
      links: ['EMI Calculator', 'Loan Eligibility', 'Documents Required', 'FAQs', 'Privacy Policy'],
    },
  ]

  return (
    <footer style={{ background: '#111827', color: 'rgba(255,255,255,0.7)', padding: '60px 24px 32px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 48 }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'Sora, sans-serif', fontSize: '1.4rem', fontWeight: 800, color: '#fff', marginBottom: 12 }}>
              Swift<span style={{ color: '#22C55E' }}>Loan</span>
            </div>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.7, marginBottom: 16 }}>
              Your trusted partner for quick, transparent, and hassle-free loan solutions.
              We help individuals and businesses achieve their financial goals.
            </p>
            {[
              { icon: '📞', text: '+91 98765 43210' },
              { icon: '📧', text: 'support@swiftloan.in' },
              { icon: '📍', text: 'Chennai, Tamil Nadu, India' },
            ].map(c => (
              <div key={c.text} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', marginBottom: 8 }}>
                <span>{c.icon}</span><span>{c.text}</span>
              </div>
            ))}
          </div>

          {cols.map(col => (
            <div key={col.title}>
              <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.875rem', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {col.title}
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map(l => (
                  <li key={l} style={{ fontSize: '0.875rem', cursor: 'pointer', transition: '0.2s' }}
                    onMouseEnter={e => e.target.style.color = '#fff'}
                    onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.7)'}>
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, fontSize: '0.82rem' }}>
          <span>© 2026 SwiftLoan. All rights reserved.</span>
          <span>Made with ❤️ in Chennai, India</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 500px) { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  )
}
