import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'

const BSTAT = ['New', 'Confirmed', 'Driver Assigned', 'Completed', 'Cancelled']
const CSTAT = ['Open', 'In Progress', 'Resolved']

function AdminLoginLayout({ children }) {
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-10">
      <div className="absolute -left-24 -top-24 -z-10 h-80 w-80 rounded-full bg-blue-600/30 blur-3xl" />
      <div className="absolute -bottom-28 -right-20 -z-10 h-96 w-96 rounded-full bg-indigo-500/25 blur-3xl" />
      <section className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">
        <aside className="hidden flex-col justify-between bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 p-10 text-white md:flex">
          <div>
            <p className="text-3xl font-black tracking-tight">Insta<span className="text-cyan-300">cab</span></p>
            <p className="mt-2 text-sm font-semibold text-blue-100">ADMIN CONSOLE</p>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-200">Your business, in control</p>
            <h1 className="mt-4 text-4xl font-black leading-tight">Manage every ride with confidence.</h1>
            <p className="mt-4 max-w-sm leading-7 text-blue-100">View bookings, follow up on customer support, and keep your service moving.</p>
          </div>
          <p className="text-xs text-blue-200">Secure access for Instacab administrators</p>
        </aside>
        <div className="p-7 sm:p-10 md:p-12">
          <Link to="/" className="inline-block text-2xl font-black tracking-tight md:hidden">
            <span className="text-slate-900">Insta</span><span className="text-blue-600">cab</span>
          </Link>
          {children}
        </div>
      </section>
    </main>
  )
}

function SupabaseSetupNotice() {
  return (
    <div className="flex min-h-full flex-col justify-center py-4">
      <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-amber-700">Setup required</p>
      <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Admin login isn’t configured</h2>
      <p className="mt-3 text-sm leading-6 text-slate-600">The deployed site can’t find its public Supabase connection settings, so sign-in is unavailable.</p>
      <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        <p className="font-bold">In Vercel, open Settings → Environment Variables and add:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li><code>VITE_SUPABASE_URL</code></li>
          <li><code>VITE_SUPABASE_ANON_KEY</code></li>
        </ul>
        <p className="mt-3">Apply them to Production, save, then redeploy so Vite can include them in the build.</p>
      </div>
      <p className="mt-4 text-xs leading-5 text-slate-500">Use the public anon/publishable key only. Never put a Supabase service-role or secret key in a browser app.</p>
      <Link to="/" className="btn mt-6 w-full !rounded-xl !py-3">Back to website</Link>
    </div>
  )
}

function useAdminSession() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!supabase) {
      setLoading(false)
      return
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  return { session, loading }
}

export function AdminLogin() {
  const { session, loading } = useAdminSession()
  const navigate = useNavigate()
  const [login, setLogin] = useState({ email: '', password: '' })
  const [err, setErr] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  if (!supabase) return (
    <AdminLoginLayout>
      <SupabaseSetupNotice />
    </AdminLoginLayout>
  )
  if (loading) return (
    <AdminLoginLayout>
      <p className="py-16 text-center text-sm font-semibold text-slate-600">Checking admin login...</p>
    </AdminLoginLayout>
  )
  if (session) return <Navigate to="/admin" replace />

  return (
    <AdminLoginLayout>
      <div className="mb-8 mt-8 md:mt-4">
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-blue-600">Admin portal</p>
        <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Welcome back</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">Sign in to manage your bookings and customer requests.</p>
      </div>
      <form className="space-y-5" onSubmit={async (e) => {
        e.preventDefault()
        setErr('')
        const { error } = await supabase.auth.signInWithPassword(login)
        if (error) setErr(error.message)
        else navigate('/admin', { replace: true })
      }}>
        <label className="block space-y-2 text-sm font-bold text-slate-700">
          Email address
          <input className="field !rounded-xl !py-3" type="email" autoComplete="username" placeholder="admin@example.com" value={login.email} onChange={(e) => setLogin({ ...login, email: e.target.value })} required />
        </label>
        <label className="block space-y-2 text-sm font-bold text-slate-700">
          Password
          <span className="relative block">
            <input className="field !rounded-xl !py-3 !pr-16" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" value={login.password} onChange={(e) => setLogin({ ...login, password: e.target.value })} required />
            <button type="button" className="absolute inset-y-0 right-3 my-auto h-8 rounded-md px-2 text-xs font-extrabold text-blue-700 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600" aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </span>
        </label>
        {err && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{err}</p>}
        <button className="btn w-full !rounded-xl !py-3.5">Sign in to Instacab</button>
      </form>
      <p className="mt-6 text-center text-xs text-slate-400">Authorized Instacab administrators only</p>
    </AdminLoginLayout>
  )
}

export default function Admin() {
  const { session, loading } = useAdminSession()
  const [tab, setTab] = useState('bookings')
  const [rows, setRows] = useState([])
  const [q, setQ] = useState('')
  const [err, setErr] = useState('')
  const [signOutErr, setSignOutErr] = useState('')

  const load = async () => {
    const { data, error } = await supabase.from(tab).select('*').order('created_at', { ascending: false })
    if (error) {
      setErr(error.message)
      return
    }
    setRows(data || [])
  }
  useEffect(() => { if (session) load() }, [session, tab])

  if (!supabase) return <AdminLoginLayout><SupabaseSetupNotice /></AdminLoginLayout>
  if (loading) return <p className="p-10">Checking admin login...</p>
  if (!session) return <Navigate to="/admin/login" replace />

  const setStatus = async (id, status) => { await supabase.from(tab).update({ status }).eq('id', id); load() }
  const shown = rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q.toLowerCase()))
  const count = (s) => rows.filter((r) => r.status === s).length
  const activeCount = rows.filter((r) => ['Confirmed', 'Driver Assigned', 'In Progress'].includes(r.status)).length
  const completedCount = rows.filter((r) => ['Completed', 'Resolved'].includes(r.status)).length

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-2xl font-black tracking-tight">
              <span className="text-slate-950">Insta</span><span className="text-blue-600">cab</span>
            </Link>
            <span className="hidden rounded-full bg-blue-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-blue-700 sm:inline-flex">Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden max-w-52 truncate text-sm text-slate-500 md:inline">{session.user.email}</span>
            <Link to="/" className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700">
              View website
            </Link>
            <button className="inline-flex items-center rounded-lg bg-slate-900 px-3 py-2 text-sm font-bold text-white transition hover:bg-slate-700" onClick={async () => {
              setSignOutErr('')
              const { error } = await supabase.auth.signOut()
              if (error) setSignOutErr(error.message)
            }}>
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-7">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-600">Dashboard</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-950">Good to see you, Admin</h1>
          <p className="mt-2 text-sm text-slate-500">Manage bookings and customer support from one place.</p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">Total {tab}</p>
            <p className="mt-2 text-3xl font-black text-slate-950">{rows.length}</p>
          </div>
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <p className="text-sm font-semibold text-blue-700">{tab === 'bookings' ? 'New bookings' : 'Open complaints'}</p>
            <p className="mt-2 text-3xl font-black text-blue-900">{count(tab === 'bookings' ? 'New' : 'Open')}</p>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
            <p className="text-sm font-semibold text-emerald-700">In progress / completed</p>
            <p className="mt-2 text-3xl font-black text-emerald-900">{activeCount + completedCount}</p>
          </div>
        </div>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-2">
              {['bookings', 'complaints'].map((t) => <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-4 py-2 text-sm font-extrabold capitalize transition ${tab === t ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{t}</button>)}
            </div>
            <input className="field !w-full sm:!w-72" placeholder="Search name, phone, city, ID" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <p className="mt-3 text-sm text-slate-500">{rows.length} total · {count(tab === 'bookings' ? 'New' : 'Open')} {tab === 'bookings' ? 'new' : 'open'}</p>
          {(err || signOutErr) && <p role="alert" className="mt-3 text-sm font-bold text-red-600">{err || signOutErr}</p>}
          <div className="mt-4 space-y-3">
            {shown.map((r) => tab === 'bookings' ? (
              <div key={r.id} className="rounded-xl border border-slate-200 bg-white p-4 text-sm transition hover:border-blue-200 hover:shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <b>{r.booking_ref} · {r.customer_name} · <a className="text-blue-700 hover:underline" href={`tel:${r.phone}`}>{r.phone}</a></b>
                  <select className="field !w-44" value={r.status} onChange={(e) => setStatus(r.id, e.target.value)}>{BSTAT.map((s) => <option key={s}>{s}</option>)}</select>
                </div>
                <p className="mt-2">{r.trip_type}: {r.pickup_city} → {r.drop_city || 'Local'} · {r.travel_date} {r.travel_time} {r.return_date && `(return ${r.return_date})`}</p>
                <p className="mt-1">{r.vehicle} · {r.passengers} pax · ~{r.distance_km} km · <b>₹{Number(r.estimated_fare).toLocaleString('en-IN')}</b></p>
                <p className="mt-1 text-slate-500">{r.pickup_address} {r.drop_address && `→ ${r.drop_address}`}</p>
                <p className="mt-2 whitespace-pre-wrap break-words"><b>Special requests / message:</b> {r.notes || 'No special request provided'}</p>
                <a className="mt-3 inline-block font-bold text-green-700 hover:underline" target="_blank" rel="noreferrer" href={`https://wa.me/91${r.phone}?text=${encodeURIComponent(`Hi ${r.customer_name}, your Instacab booking ${r.booking_ref} is confirmed.`)}`}>Reply on WhatsApp</a>
              </div>
            ) : (
              <div key={r.id} className="rounded-xl border border-slate-200 bg-white p-4 text-sm transition hover:border-blue-200 hover:shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <b>{r.ticket_ref} · {r.name} · {r.phone} · {r.category}</b>
                  <select className="field !w-40" value={r.status} onChange={(e) => setStatus(r.id, e.target.value)}>{CSTAT.map((s) => <option key={s}>{s}</option>)}</select>
                </div>
                <p className="mt-2">Booking: {r.booking_ref || '-'}</p>
                <p className="mt-2 whitespace-pre-wrap break-words"><b>Complaint message:</b> {r.message || 'No message provided'}</p>
              </div>
            ))}
            {!shown.length && <p className="rounded-xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">Nothing here yet. New {tab} will appear as soon as customers submit the forms.</p>}
          </div>
        </section>
      </main>
    </div>
  )
}
