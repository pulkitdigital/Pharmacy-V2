import { Outlet } from 'react-router-dom'
import TopBar from './TopBar.jsx'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import WhatsAppButton from './WhatsAppButton.jsx'
import ScrollToTop from '../ScrollToTop.jsx'
import PharmacySchema from '../PharmacySchema.jsx'

export default function Layout() {
  return (
    <>
      <PharmacySchema />
      <ScrollToTop />
      <a href="#main" className="sr-only focus:not-sr-only focus:block focus:p-3">Skip to content</a>
      <TopBar />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
