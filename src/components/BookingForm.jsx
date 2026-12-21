import { useEffect, useMemo, useState } from 'react'
import { CITIES, VEHICLES, roadKm, waLink } from '../data.js'
import { supabase } from '../lib/supabase.js'

const today = () => new Date().toISOString().slice(0, 10)
const init = { trip: 'One Way', from: 'Delhi NCR', to: 'Jaipur', pAddr: '', dAddr: '', date: '', time: '09:00', rDate: '', pax: 2, name: '', phone: '', notes: '' }

export default function BookingForm({ vehicle, onVehicleChange, selectedRoute }) {
  const [f, setF] = useState(init)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const [fallbackLink, setFallbackLink] = useState('')
  const [fareChecked, setFareChecked] = useState(false)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const city = (name) => CITIES.find((item) => item.name === name)

  useEffect(() => {
    if (!selectedRoute) return
    setF((current) => ({ ...current, trip: 'One Way', from: selectedRoute.from, to: selectedRoute.to }))
    setFareChecked(false)
    setDetailsOpen(false)
    setMsg('')
  }, [selectedRoute])

  const set = (key) => (event) => {
    const value = event.target.value
    setF((current) => ({ ...current, [key]: value }))
    if (['trip', 'from', 'to', 'date', 'time', 'rDate'].includes(key)) {
      setFareChecked(false)
      setDetailsOpen(false)
    }
  }

  const quote = useMemo(() => {
    const selectedVehicle = VEHICLES.find((item) => item.name === vehicle)
    let km = f.trip === 'Local (8 hrs / 80 km)' ? 80 : roadKm(city(f.from), city(f.to))
    let billed = km
    if (f.trip === 'Round Trip') {
      const days = f.date && f.rDate ? Math.max(1, Math.round((new Date(f.rDate) - new Date(f.date)) / 864e5) + 1) : 1
      billed = Math.max(km * 2, 250 * days)
      km *= 2
    } else if (f.trip === 'One Way') {
      billed = Math.max(km, 130)
    }
    return { km, billed, fare: Math.round(billed * selectedVehicle.rate), vehicle: selectedVehicle }
  }, [f, vehicle])

  async function submit(event) {
    event.preventDefault()
    setMsg('')
    setFallbackLink('')
    if (!fareChecked) {
      setFareChecked(true)
      return
    }
    if (!detailsOpen) {
      setDetailsOpen(true)
      return
    }
    if (!/^[6-9]\d{9}$/.test(f.phone)) {
      setMsg('Enter a valid 10-digit mobile number.')
      return
    }
    if (f.trip === 'Round Trip' && f.rDate < f.date) {
      setMsg('Return date must be after the travel date.')
      return
    }

    setBusy(true)
    const reference = 'IC' + Date.now().toString().slice(-7)
    const row = {
      booking_ref: reference,
      trip_type: f.trip,
      pickup_city: f.from,
      drop_city: f.trip.startsWith('Local') ? null : f.to,
      pickup_address: f.pAddr,
      drop_address: f.dAddr,
      travel_date: f.date,
      travel_time: f.time,
      return_date: f.rDate || null,
      vehicle,
      passengers: +f.pax,
      distance_km: quote.km,
      estimated_fare: quote.fare,
      customer_name: f.name,
      phone: f.phone,
      notes: f.notes.trim() || null,
    }
    const text = `*New Instacab Booking* (${reference})\nName: ${f.name}\nPhone: ${f.phone}\nTrip: ${f.trip}\nFrom: ${f.from}${f.pAddr ? ' (' + f.pAddr + ')' : ''}\nTo: ${f.trip.startsWith('Local') ? '-' : f.to}${f.dAddr ? ' (' + f.dAddr + ')' : ''}\nDate: ${f.date} ${f.time}${f.rDate ? '\nReturn: ' + f.rDate : ''}\nCar: ${vehicle} (${f.pax} pax)\nDistance: ~${quote.km} km\nEst. fare: Rs ${quote.fare.toLocaleString('en-IN')}\nNotes: ${f.notes || '-'}`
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
    <form onSubmit={submit} className="rounded-2xl bg-white p-4 text-ink shadow-2xl sm:p-5">
      <h2 className="mb-3 text-lg font-extrabold">Check your cab fare</h2>
      <div className="mb-3 grid grid-cols-3 gap-1 rounded-lg bg-mist p-1 text-xs font-extrabold">
        {['One Way', 'Round Trip', 'Local (8 hrs / 80 km)'].map((trip) => (
          <button type="button" key={trip} onClick={() => {
            setF((current) => ({ ...current, trip }))
            setFareChecked(false)
            setDetailsOpen(false)
          }} className={`rounded-md px-2 py-2 ${f.trip === trip ? 'bg-brand text-ink' : ''}`}>{trip.split(' (')[0]}</button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="text-xs font-bold">Pickup
          <select required className="field mt-1" value={f.from} onChange={set('from')}>{CITIES.map((item) => <option key={item.name}>{item.name}</option>)}</select>
        </label>
        {!f.trip.startsWith('Local') && <label className="text-xs font-bold">Drop
          <select required className="field mt-1" value={f.to} onChange={set('to')}>{CITIES.map((item) => <option key={item.name}>{item.name}</option>)}</select>
        </label>}
        <label className="text-xs font-bold">Date
          <input required type="date" min={today()} className="field mt-1" value={f.date} onChange={set('date')} />
        </label>
        <label className="text-xs font-bold">Pickup time
          <input required type="time" className="field mt-1" value={f.time} onChange={set('time')} />
        </label>
        {f.trip === 'Round Trip' && <label className="text-xs font-bold">Return date
          <input required type="date" min={f.date || today()} className="field mt-1" value={f.rDate} onChange={set('rDate')} />
        </label>}
        <label className="col-span-2 text-xs font-bold">Car type
          <select required className="field mt-1" value={vehicle} onChange={(event) => onVehicleChange(event.target.value)}>
            {VEHICLES.map((item) => <option key={item.name} value={item.name}>{item.name} · ₹{item.rate}/km</option>)}
          </select>
        </label>
      </div>

      {fareChecked && (
        <div className="mt-4 rounded-xl bg-mist p-4" aria-live="polite">
          <div className="flex items-end justify-between gap-3">
            <div className="text-xs text-slate-600">Estimated fare · approx. {quote.km} km</div>
            <div className="text-2xl font-extrabold text-ink">₹{quote.fare.toLocaleString('en-IN')}</div>
          </div>
          <p className="mt-1 text-xs text-slate-600">{quote.billed} billed km × ₹{quote.vehicle.rate}/km. Tolls, state tax and parking are extra; final fare is confirmed on WhatsApp.</p>
        </div>
      )}

      {detailsOpen && (
        <>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="text-xs font-bold">Your name
              <input required className="field mt-1" value={f.name} onChange={set('name')} />
            </label>
            <label className="text-xs font-bold">Mobile number
              <input required inputMode="numeric" maxLength={10} className="field mt-1" placeholder="10-digit number" value={f.phone} onChange={set('phone')} />
            </label>
            <label className="text-xs font-bold">Pickup address (optional)
              <input className="field mt-1" placeholder="Area, landmark" value={f.pAddr} onChange={set('pAddr')} />
            </label>
            {!f.trip.startsWith('Local') && <label className="text-xs font-bold">Drop address (optional)
              <input className="field mt-1" placeholder="Area, landmark" value={f.dAddr} onChange={set('dAddr')} />
            </label>}
            <label className="text-xs font-bold">Passengers
              <input type="number" min="1" max="15" className="field mt-1" value={f.pax} onChange={set('pax')} />
            </label>
          </div>
          <label className="mt-3 block text-xs font-bold">Special requests (optional)
            <input className="field mt-1" placeholder="Luggage, child seat, carrier…" value={f.notes} onChange={set('notes')} />
          </label>
          <label className="mt-3 flex cursor-pointer items-start gap-2 text-xs leading-relaxed text-slate-700">
            <input required type="checkbox" checked={acceptedTerms} onChange={(event) => setAcceptedTerms(event.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-brand" />
            <span>I have read and agree to the <a href="#booking-terms" className="font-extrabold text-ink underline decoration-brand decoration-2 underline-offset-2">Terms &amp; Conditions</a>.</span>
          </label>
          <details id="booking-terms" className="booking-terms mt-2 rounded-lg bg-mist px-3 py-2 text-xs text-slate-600">
            <summary className="cursor-pointer font-bold text-ink">View booking terms</summary>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              <li>Fare and availability are confirmed by our team on WhatsApp.</li>
              <li>Tolls, state taxes, parking and applicable night charges are extra.</li>
              <li>Please provide accurate trip and contact details and be ready at the agreed pickup time.</li>
              <li>Cancellation is free for requests made at least 1 hour before pickup. Later changes are subject to confirmation by our team.</li>
            </ul>
          </details>
        </>
      )}

      {msg && <p role="alert" className="mt-3 text-sm font-bold text-red-600">{msg}</p>}
      {fallbackLink && <a className="btn mt-3 w-full" href={fallbackLink} target="_blank" rel="noreferrer">Continue booking on WhatsApp</a>}
      <button className="btn mt-4 w-full py-3.5 text-base" disabled={busy}>
        {busy ? 'Sending…' : !fareChecked ? 'Check Fare' : detailsOpen ? 'Book now & confirm on WhatsApp' : 'Continue booking'}
      </button>
    </form>
  )
}
