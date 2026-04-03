'use client'
import Link from 'next/link'
import EMICalculator from '../components/EMICalculator'
import Footer from '../components/Footer'

const loanTypes = [
  { icon: '🏠', bg: '#EFF4FF', title: 'Home Loan',     desc: 'Finance your dream home with competitive interest rates and flexible repayment options.', rate: 'Starting at 8.5% p.a.' },
  { icon: '👤', bg: '#F0FDF4', title: 'Personal Loan', desc: 'Instant personal loans for any need — medical, wedding, travel, or education.',           rate: 'Starting at 10.9% p.a.' },
  { icon: '💼', bg: '#FFF7ED', title: 'Business Loan', desc: 'Grow your business with collateral-free loans for working capital and expansion.',          rate: 'Starting at 12.5% p.a.' },
]

const testimonials = [
  { text: 'Got my home loan approved in just 3 days! The team was incredibly helpful and transparent throughout the process.', name: 'Ramesh K.', city: 'Chennai',   color: '#1A4FBA', initials: 'RK' },
  { text: 'SwiftLoan helped me get a business loan when others refused. Highly recommend to anyone needing quick finance!',    name: 'Priya S.', city: 'Mumbai',    color: '#16A34A', initials: 'PS' },
  { text: 'Simple process, quick approval. The EMI calculator helped me plan my monthly budget before I even applied.',       name: 'Arun P.', city: 'Ahmedabad', color: '#D97706', initials: 'AP' },
]

const stats = [
  ['100+',   'Customers Served'],
  ['Rs.500Cr+', 'Loans Disbursed'],
  ['3 Days', 'Avg. Approval Time'],
  ['98%',    'Customer Satisfaction'],
]

export default function HomePage() {
  return (
    <div>
      {/* ── HERO ── */}
      <section style={{
        background: 'linear-gradient(135deg, #0F2E6E 0%, #1A4FBA 50%, #2563EB 100%)',
        padding: '80px 24px 100px', position: 'relative', overflow: 'hidden',
      }}>
        <div className="hero-pattern" style={{ position: 'absolute', inset: 0, opacity: 1 }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }} className="hero-grid">
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', padding: '6px 14px', borderRadius: 99, color: 'rgba(255,255,255,0.9)', fontSize: '0.8rem', fontWeight: 500, marginBottom: 20 }}>
              <span style={{ width: 6, height: 6, background: '#4ade80', borderRadius: '50%', display: 'inline-block' }} />
              100% Digital &middot; Instant Approval
            </div>
            <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 800, color: '#fff', lineHeight: 1.15, marginBottom: 20 }}>
              Get Your Loan<br />
              <span style={{ color: '#4ade80' }}>Approved Faster</span><br />
              &amp; Easier
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.05rem', marginBottom: 32, lineHeight: 1.7 }}>
              Simple online application, minimal documents, and quick disbursal.
              Your financial goals are just a few clicks away.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link href="/apply" style={{ padding: '14px 28px', background: '#fff', color: '#0F3591', borderRadius: 12, fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.15)', transition: '0.2s' }}>
                Apply Now &rarr;
              </Link>
              <Link href="/emi" style={{ padding: '14px 28px', background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.4)', borderRadius: 12, fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none' }}>
                EMI Calculator
              </Link>
            </div>
          </div>

          {/* Stats card */}
          <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 28, padding: 32 }}>
            {[['Rs.500Cr+', 'Loans Disbursed'], ['100+', 'Happy Customers'], ['3 Days', 'Avg Approval'], ['98%', 'Satisfaction Rate']].map(([n, l]) => (
              <div key={l} style={{ padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontFamily: 'Sora, sans-serif', fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>{n}</div>
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .hero-grid { grid-template-columns: 1fr !important; }
            .hero-grid > div:last-child { display: none; }
          }
        `}</style>
      </section>

      {/* ── LOAN TYPES ── */}
      <section style={{ padding: '80px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ display: 'inline-block', padding: '4px 14px', background: '#EFF4FF', color: '#1A4FBA', borderRadius: 99, fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>
              Loan Products
            </div>
            <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, color: '#111827', marginBottom: 12 }}>
              Find the Right Loan for You
            </h2>
            <p style={{ color: '#6B7280', fontSize: '1rem', maxWidth: 500, margin: '0 auto' }}>
              We offer a range of loan products designed to meet every financial need.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }} className="loan-grid">
            {loanTypes.map(l => (
              <Link key={l.title} href="/apply" style={{ textDecoration: 'none' }}>
                <div style={{ background: '#fff', borderRadius: 20, padding: 32, boxShadow: '0 4px 16px rgba(26,79,186,0.09)', border: '2px solid transparent', transition: '0.3s', cursor: 'pointer' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#1A4FBA'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(26,79,186,0.15)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(26,79,186,0.09)' }}>
                  <div style={{ width: 56, height: 56, borderRadius: 14, background: l.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', marginBottom: 20 }}>
                    {l.icon}
                  </div>
                  <h3 style={{ fontFamily: 'Sora, sans-serif', fontSize: '1.1rem', fontWeight: 700, marginBottom: 8, color: '#111827' }}>{l.title}</h3>
                  <p style={{ color: '#6B7280', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: 16 }}>{l.desc}</p>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#1A4FBA' }}>{l.rate}</div>
                  <div style={{ marginTop: 16, color: '#1A4FBA', fontSize: '0.85rem', fontWeight: 600 }}>Apply Now &rarr;</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <style>{`@media(max-width:768px){.loan-grid{grid-template-columns:1fr !important}}`}</style>
      </section>

      {/* ── TRUST STATS ── */}
      <section style={{ padding: '60px 24px', background: 'linear-gradient(135deg, #0F3591, #1A4FBA)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 32, textAlign: 'center' }} className="trust-grid">
          {stats.map(([n, l]) => (
            <div key={l}>
              <div style={{ fontFamily: 'Sora, sans-serif', fontSize: '2.2rem', fontWeight: 800, color: '#fff', marginBottom: 4 }}>{n}</div>
              <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem' }}>{l}</div>
            </div>
          ))}
        </div>
        <style>{`@media(max-width:768px){.trust-grid{grid-template-columns:repeat(2,1fr) !important}}`}</style>
      </section>

      {/* ── EMI CALCULATOR ── */}
      <section style={{ padding: '80px 24px', background: '#F9FAFB' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ display: 'inline-block', padding: '4px 14px', background: '#EFF4FF', color: '#1A4FBA', borderRadius: 99, fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>
              EMI Calculator
            </div>
            <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, color: '#111827', marginBottom: 12 }}>
              Plan Your Repayments
            </h2>
            <p style={{ color: '#6B7280', fontSize: '1rem' }}>Use our free EMI calculator to understand your monthly payment before applying.</p>
          </div>
          <EMICalculator />
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <Link href="/apply" style={{ padding: '14px 32px', background: '#1A4FBA', color: '#fff', borderRadius: 12, fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none', display: 'inline-block' }}>
              Apply for a Loan &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: '80px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ display: 'inline-block', padding: '4px 14px', background: '#EFF4FF', color: '#1A4FBA', borderRadius: 99, fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>
              Testimonials
            </div>
            <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, color: '#111827' }}>
              What Our Customers Say
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }} className="test-grid">
            {testimonials.map(t => (
              <div key={t.name} style={{ background: '#fff', borderRadius: 20, padding: 28, boxShadow: '0 4px 16px rgba(26,79,186,0.09)' }}>
                <div style={{ color: '#FBBF24', fontSize: '1rem', marginBottom: 12 }}>★★★★★</div>
                <p style={{ color: '#4B5563', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 16, fontStyle: 'italic' }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: t.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.85rem' }}>
                    {t.initials}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1F2937' }}>{t.name}</div>
                    <div style={{ fontSize: '0.8rem', color: '#6B7280' }}>{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:768px){.test-grid{grid-template-columns:1fr !important}}`}</style>
      </section>

      {/* ── CTA STRIP ── */}
      <section style={{ background: 'linear-gradient(135deg, #16A34A, #22C55E)', padding: '60px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, color: '#fff', marginBottom: 12 }}>
            Ready to Get Started?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: 28, fontSize: '1.05rem' }}>
            Apply in minutes. Get approved in days. Reach out via WhatsApp for instant assistance.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/apply" style={{ padding: '14px 28px', background: '#fff', color: '#16A34A', borderRadius: 12, fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>
              Apply for Loan
            </Link>
            <button style={{ padding: '14px 28px', background: 'rgba(255,255,255,0.2)', color: '#fff', border: '2px solid rgba(255,255,255,0.4)', borderRadius: 12, fontWeight: 600, fontSize: '0.95rem', cursor: 'pointer' }}>
              WhatsApp Us
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
