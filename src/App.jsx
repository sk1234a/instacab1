import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home.jsx'
import Admin, { AdminLogin } from './pages/Admin.jsx'
import { PHONE_DISPLAY, waLink } from './data.js'

export const Logo = ({ light }) => (
  <img src="/instacab.jpeg" alt="InstaCab" className={`w-36 object-contain ${light ? 'rounded bg-white' : ''}`} />
)

function Header() {
  const links = [['Book', '#book'], ['Fleet', '#fleet'], ['Cities', '#cities'], ['One-way', '#oneway'], ['FAQ', '#faq'], ['Support', '#support']]
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/"><Logo /></Link>
        <nav className="hidden gap-6 text-sm font-bold md:flex">
          {links.map(([l, h]) => <a key={l} href={'/' + h} className="hover:text-brand">{l}</a>)}
        </nav>
        <a className="btn !py-2" href={waLink('Hi Instacab, I want to book a cab.')} target="_blank" rel="noreferrer">WhatsApp us</a>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div><Logo light /><p className="mt-3 text-sm">Reliable outstation, one-way and round-trip cabs across 40 cities in North India.</p></div>
        <div><h4 className="font-bold text-white">Company</h4><ul className="mt-3 space-y-2 text-sm"><li><a href="/#fleet">Fleet & rates</a></li><li><a href="/#cities">Cities</a></li><li><a href="/#faq">FAQ</a></li></ul></div>
        <div><h4 className="font-bold text-white">Help</h4><ul className="mt-3 space-y-2 text-sm"><li><a href="/#support">Raise a complaint</a></li><li><a href="/#support">Technical support</a></li><li><a href="/#oneway">Cancellation policy</a></li></ul></div>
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
      {!isAdminRoute && <a href={waLink('Hi Instacab, I need help.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 rounded-full bg-green-500 px-4 py-3 text-sm font-extrabold text-white shadow-lg">WhatsApp</a>}
    </>
  )
}
