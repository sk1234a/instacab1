import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home.jsx'
import Admin, { AdminLogin } from './pages/Admin.jsx'
import { PHONE_DISPLAY, waLink } from './data.js'

export const Logo = ({ light }) => (
  <span className={light ? 'inline-flex rounded-lg bg-white px-2 py-1' : 'inline-flex'}>
    <img src="/instacab-logo.png" alt="InstaCab" className="h-8 w-auto max-w-[clamp(7.5rem,38vw,10rem)] object-contain sm:h-9 sm:max-w-44" />
  </span>
)

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <Link to="/"><Logo /></Link>
        <a className="btn whatsapp-action min-h-11 shrink-0 gap-2 !px-3 !py-2 sm:!px-4" href={waLink('Hi Instacab, I need help planning my ride.')} target="_blank" rel="noreferrer" aria-label="Message Instacab on WhatsApp">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M12.04 2a9.87 9.87 0 0 0-8.5 14.89L2.2 22l5.25-1.38A9.93 9.93 0 1 0 12.04 2Zm0 17.98a8.03 8.03 0 0 1-4.1-1.12l-.3-.18-3.12.82.83-3.04-.2-.31a8.06 8.06 0 1 1 6.89 3.83Zm4.42-6.04c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.95-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.15 1.51.09.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
          </svg>
          <span>WhatsApp</span>
        </a>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div><Logo light /><p className="mt-3 text-sm">Reliable local, one-way and round-trip cabs, with a network across 2,500+ cities.</p></div>
        <div><h4 className="font-bold text-white">Company</h4><ul className="mt-3 space-y-2 text-sm"><li><a href="/#fleet">Cars & rates</a></li><li><a href="/#routes">Popular routes</a></li><li><a href="/#faq">FAQ</a></li></ul></div>
        <div><h4 className="font-bold text-white">Plan your trip</h4><ul className="mt-3 space-y-2 text-sm"><li><a href="/#tours">Tour ideas</a></li><li><a href="/#how">How to book</a></li><li><a href="/#book">Check fare</a></li></ul></div>
        <div><h4 className="font-bold text-white">Contact</h4><p className="mt-3 text-sm">Call / WhatsApp<br /><a className="font-bold text-green-400 hover:underline" href="tel:+918178010713">{PHONE_DISPLAY}</a><br /><a className="font-bold text-[#25D366] underline underline-offset-2" href={waLink('Hi Instacab, I need help with a ride.')} target="_blank" rel="noreferrer">Message us on WhatsApp</a><br />Open 24 x 7</p></div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs">© {new Date().getFullYear()} Instacab. All rights reserved. Fares are estimates; tolls and taxes extra.</p>
    </footer>
  )
}

export default function App() {
  const { pathname, hash } = useLocation()
  const isAdminRoute = pathname.startsWith('/admin')
  useEffect(() => { if (hash) setTimeout(() => document.querySelector(hash)?.scrollIntoView(), 50) }, [hash, pathname])
  return (
    <>
      {!isAdminRoute && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/login" element={<AdminLogin />} />
      </Routes>
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <a href="tel:+918178010713" aria-label="Call Instacab" title="Call Instacab"
        className="call-action fixed right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:right-5"
        style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom))' }}>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
          <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.56 3.57.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.19 2.45.56 3.57a1 1 0 0 1-.25 1.02l-2.19 2.2Z" />
        </svg>
      </a>}
    </>
  )
}
