import { useMemo, useState } from 'react'
import { CITIES, VEHICLES, roadKm, waLink } from '../data.js'
import { supabase } from '../lib/supabase.js'

const today = () => new Date().toISOString().slice(0, 10)
const init = { trip: 'One Way', from: 'Delhi NCR', to: 'Jaipur', pAddr: '', dAddr: '', date: '', time: '09:00', rDate: '', vehicle: VEHICLES[1].name, pax: 2, name: '', phone: '', notes: '' }

export default function BookingForm() {
  const [f, setF] = useState(init)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const [fallbackLink, setFallbackLink] = useState('')
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const city = (n) => CITIES.find((c) => c.name === n)

  const q = useMemo(() => {
    const v = VEHICLES.find((x) => x.name === f.vehicle)
    let km = f.trip === 'Local (8 hrs / 80 km)' ? 80 : roadKm(city(f.from), city(f.to))
    let billed = km
    if (f.trip === 'Round Trip') {
      const days = f.date && f.rDate ? Math.max(1, Math.round((new Date(f.rDate) - new Date(f.date)) / 864e5) + 1) : 1
      billed = Math.max(km * 2, 250 * days); km = km * 2
    } else if (f.trip === 'One Way') billed = Math.max(km, 130)
    return { km, billed, fare: Math.round(billed * v.rate), v }
  }, [f])

  async function submit(e) {
    e.preventDefault(); setMsg(''); setFallbackLink('')
    if (!/^[6-9]\d{9}$/.test(f.phone)) return setMsg('Enter a valid 10-digit mobile number.')
    if (f.trip === 'Round Trip' && f.rDate < f.date) return setMsg('Return date must be after the travel date.')
    setBusy(true)
    const ref = 'IC' + Date.now().toString().slice(-7)
    const row = { booking_ref: ref, trip_type: f.trip, pickup_city: f.from, drop_city: f.trip.startsWith('Local') ? null : f.to, pickup_address: f.pAddr, drop_address: f.dAddr,
      travel_date: f.date, travel_time: f.time, return_date: f.rDate || null, vehicle: f.vehicle, passengers: +f.pax, distance_km: q.km, estimated_fare: q.fare, customer_name: f.name, phone: f.phone, notes: f.notes.trim() || null }
    const text = `*New Instacab Booking* (${ref})\nName: ${f.name}\nPhone: ${f.phone}\nTrip: ${f.trip}\nFrom: ${f.from}${f.pAddr ? ' (' + f.pAddr + ')' : ''}\nTo: ${f.trip.startsWith('Local') ? '-' : f.to}${f.dAddr ? ' (' + f.dAddr + ')' : ''}\nDate: ${f.date} ${f.time}${f.rDate ? '\nReturn: ' + f.rDate : ''}\nCar: ${f.vehicle} (${f.pax} pax)\nDistance: ~${q.km} km\nEst. fare: Rs ${q.fare.toLocaleString('en-IN')}\nNotes: ${f.notes || '-'}`
    if (!supabase) {
      setMsg('Booking could not be saved to the admin panel because Supabase is not configured.')
      setFallbackLink(waLink(text))
      setBusy(false)
      return
    }
    const { error } = await supabase.from('bookings').insert(row)
    if (error) {
      setMsg(`Booking could not be saved to the admin panel: ${error.message}`)
      setFallbackLink(waLink(text))
      setBusy(false)
      return
    }
    setBusy(false)
    window.location.href = waLink(text)
  }

  return (
    <form onSubmit={submit} className="rounded-2xl bg-white p-5 text-ink shadow-2xl">
      <div className="mb-4 grid grid-cols-3 gap-1 rounded-lg bg-mist p-1 text-xs font-extrabold">
        {['One Way', 'Round Trip', 'Local (8 hrs / 80 km)'].map((t) => (
          <button type="button" key={t} onClick={() => setF({ ...f, trip: t })} className={`rounded-md px-2 py-2 ${f.trip === t ? 'bg-brand text-white' : ''}`}>{t.split(' (')[0]}</button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-xs font-bold">Pickup city
          <select className="field mt-1" value={f.from} onChange={set('from')}>{CITIES.map((c) => <option key={c.name}>{c.name}</option>)}</select></label>
        {!f.trip.startsWith('Local') && <label className="text-xs font-bold">Drop city
          <select className="field mt-1" value={f.to} onChange={set('to')}>{CITIES.filter((c) => c.name !== f.from).map((c) => <option key={c.name}>{c.name}</option>)}</select></label>}
        <label className="text-xs font-bold">Pickup address<input className="field mt-1" placeholder="Area, landmark" value={f.pAddr} onChange={set('pAddr')} /></label>
        {!f.trip.startsWith('Local') && <label className="text-xs font-bold">Drop address<input className="field mt-1" placeholder="Area, landmark" value={f.dAddr} onChange={set('dAddr')} /></label>}
        <label className="text-xs font-bold">Travel date<input required type="date" min={today()} className="field mt-1" value={f.date} onChange={set('date')} /></label>
        <label className="text-xs font-bold">Pickup time<input required type="time" className="field mt-1" value={f.time} onChange={set('time')} /></label>
        {f.trip === 'Round Trip' && <label className="text-xs font-bold">Return date<input required type="date" min={f.date || today()} className="field mt-1" value={f.rDate} onChange={set('rDate')} /></label>}
        <label className="text-xs font-bold">Vehicle
          <select className="field mt-1" value={f.vehicle} onChange={set('vehicle')}>{VEHICLES.map((v) => <option key={v.name} value={v.name}>{v.name} – ₹{v.rate}/km</option>)}</select></label>
        <label className="text-xs font-bold">Passengers<input type="number" min="1" max="15" className="field mt-1" value={f.pax} onChange={set('pax')} /></label>
        <label className="text-xs font-bold">Your name<input required className="field mt-1" value={f.name} onChange={set('name')} /></label>
        <label className="text-xs font-bold">Mobile number<input required inputMode="numeric" maxLength={10} className="field mt-1" placeholder="10-digit number" value={f.phone} onChange={set('phone')} /></label>
      </div>
      <label className="mt-3 block text-xs font-bold">Special requests<input className="field mt-1" placeholder="Luggage, child seat, carrier…" value={f.notes} onChange={set('notes')} /></label>
      <div className="mt-4 flex items-center justify-between rounded-lg bg-mist p-3">
        <div className="text-xs text-slate-600">Approx. distance<div className="text-lg font-extrabold text-ink">{q.km} km</div></div>
        <div className="text-right text-xs text-slate-600">Estimated fare ({q.billed} km × ₹{q.v.rate})<div className="text-2xl font-extrabold text-brand">₹{q.fare.toLocaleString('en-IN')}</div></div>
      </div>
      <p className="mt-2 text-[11px] text-slate-500">Estimate excludes tolls, state tax and parking. Final fare is confirmed on WhatsApp.</p>
      <label className="mt-3 flex cursor-pointer items-start gap-2 text-xs leading-relaxed text-slate-700">
        <input required type="checkbox" checked={acceptedTerms} onChange={(e) => setAcceptedTerms(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-brand" />
        <span>I have read and agree to the <a href="#booking-terms" className="font-extrabold text-ink underline decoration-brand decoration-2 underline-offset-2">Terms &amp; Conditions</a>.</span>
      </label>
      <details id="booking-terms" className="booking-terms mt-2 rounded-lg bg-mist px-3 py-2 text-xs text-slate-600">
        <summary className="cursor-pointer font-bold text-ink">View booking terms</summary>
        <ul className="mt-2 list-disc space-y-1 pl-4">
          <li>The fare shown is an estimate; final fare and availability are confirmed by our team on WhatsApp.</li>
          <li>Tolls, state taxes, parking and applicable night charges are extra.</li>
          <li>Please provide accurate trip and contact details and be ready at the agreed pickup time.</li>
          <li>Cancellation and changes are subject to the applicable trip policy shared during confirmation.</li>
        </ul>
      </details>
      {msg && <p role="alert" className="mt-2 text-sm font-bold text-red-600">{msg}</p>}
      {fallbackLink && <a className="btn mt-2 w-full" href={fallbackLink} target="_blank" rel="noreferrer">Continue booking on WhatsApp</a>}
      <button className="btn mt-3 w-full" disabled={busy}>{busy ? 'Sending…' : 'Book now & confirm on WhatsApp'}</button>
    </form>
  )
}
