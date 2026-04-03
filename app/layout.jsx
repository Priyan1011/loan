import './globals.css'
import Navbar from '../components/Navbar'
import WAFloat from '../components/WAFloat'

export const metadata = {
  title: 'SwiftLoan – Get Approved Faster & Easier',
  description: 'Quick, transparent, and hassle-free loan solutions for home, personal, and business needs.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
          {children}
        </main>
        <WAFloat />
      </body>
    </html>
  )
}
