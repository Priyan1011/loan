'use client'
import EMICalculator from '../../components/EMICalculator'
import Link from 'next/link'
import Footer from '../../components/Footer'

const rateCards = [
  { icon: '🏠', title: 'Home Loan',     range: '8.5% – 10%',   color: '#EFF4FF', text: '#1A4FBA' },
  { icon: '👤', title: 'Personal Loan', range: '10.9% – 15%',  color: '#F0FDF4', text: '#16A34A' },
  { icon: '💼', title: 'Business Loan', range: '12.5% – 18%',  color: '#FFF7ED', text: '#D97706' },
]

export default function EMIPage() {
  return (
    <div>
      <section style={{ padding: '80px 24px', background: '#F9FAFB', minHeight: '80vh' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ display: 'inline-block', padding: '4px 14px', background: '#EFF4FF', color: '#1A4FBA', borderRadius: 99, fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>
              Free Tool
            </div>
            <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, color: '#111827', marginBottom: 12 }}>
              EMI Calculator
            </h1>
            <p style={{ color: '#6B7280', fontSize: '1rem', maxWidth: 480, margin: '0 auto' }}>
              Plan your loan repayment in real-time. Adjust sliders to see your monthly EMI instantly.
            </p>
          </div>

          <EMICalculator />

          {/* Rate cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, maxWidth: 700, margin: '32px auto 0' }} className="rate-grid">
            {rateCards.map(r => (
              <div key={r.title} style={{ background: '#fff', borderRadius: 16, padding: '20px 16px', textAlign: 'center', boxShadow: '0 2px 12px rgba(26,79,186,0.07)' }}>
                <div style={{ fontSize: '1.6rem', marginBottom: 8 }}>{r.icon}</div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1F2937', marginBottom: 4 }}>{r.title}</div>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: r.text, background: r.color, padding: '3px 10px', borderRadius: 99, display: 'inline-block' }}>{r.range} p.a.</div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/apply" style={{ padding: '14px 32px', background: '#1A4FBA', color: '#fff', borderRadius: 12, fontWeight: 700, textDecoration: 'none', display: 'inline-block' }}>
              Apply for a Loan &rarr;
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <style>{`@media(max-width:600px){.rate-grid{grid-template-columns:1fr !important}}`}</style>
    </div>
  )
}
