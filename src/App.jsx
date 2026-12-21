import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home.jsx'
import Admin, { AdminLogin } from './pages/Admin.jsx'
import { PHONE_DISPLAY, waLink } from './data.js'

export const Logo = ({ light }) => (
  <span className={`text-2xl font-black italic tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
    Insta<span className="text-brand">Cab</span>
  </span>
)

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/"><Logo /></Link>
        <a className="btn min-h-11 !py-2" href="tel:+918178010713">Call</a>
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
        <div><h4 className="font-bold text-white">Contact</h4><p className="mt-3 text-sm">Call / WhatsApp<br /><a className="font-bold text-white" href={`tel:+918178010713`}>{PHONE_DISPLAY}</a><br />Open 24 x 7</p></div>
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
      {!isAdminRoute && <a href={waLink('Hi Instacab, I need help.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:bg-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 8.5c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.8 1.2 1.4 2 1.8.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .4-.2 1-.6 1.3-.4.4-1 .6-1.6.5-1-.1-2.2-.6-3.5-1.7-1.1-.9-1.8-2-2-2.9-.3-.9-.2-1.6.1-2.2Z" fill="currentColor" />
        </svg>
      </a>}
    </>
  )
}
