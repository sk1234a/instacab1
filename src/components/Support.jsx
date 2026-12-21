import { useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { PHONE_DISPLAY, waLink } from '../data.js'

export default function Support() {
  const [f, setF] = useState({ name: '', phone: '', booking: '', category: 'Driver / vehicle issue', message: '' })
  const [done, setDone] = useState('')
  const [error, setError] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  async function submit(e) {
    e.preventDefault()
    setError('')
    const ref = 'TK' + Date.now().toString().slice(-6)
    if (!supabase) {
      setError('Complaint could not be saved because Supabase is not configured.')
      return
    }
    const { error } = await supabase.from('complaints').insert({ ticket_ref: ref, name: f.name, phone: f.phone, booking_ref: f.booking || null, category: f.category, message: f.message })
    if (error) {
      setError(`Complaint could not be saved: ${error.message}`)
      return
    }
    setDone(ref)
    window.open(waLink(`*Instacab Complaint* (${ref})\nName: ${f.name}\nPhone: ${f.phone}\nBooking: ${f.booking || '-'}\nIssue: ${f.category}\n${f.message}`), '_blank')
  }
  return (
    <section id="support" className="bg-mist py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold">Help, complaints and technical support</h2>
          <p className="mt-3 text-slate-600">Something went wrong with a ride, a payment or the website? Tell us here. Every complaint gets a ticket number and is reviewed by our support team.</p>
          <ul className="mt-6 space-y-3 text-sm">
            <li><b>Call or WhatsApp:</b> <a className="text-brand font-bold" href="tel:+918178010713">{PHONE_DISPLAY}</a> (24 x 7)</li>
            <li><b>Booking issues:</b> Share your booking ID (e.g. IC1234567) for the fastest help.</li>
            <li><b>Website or app problems:</b> Our tech team replies within 2 hours. Choose "Website / technical issue".</li>
            <li><b>Escalation:</b> If not resolved in 24 hours, message "ESCALATE" with your ticket number on WhatsApp.</li>
          </ul>
        </div>
        <form onSubmit={submit} className="rounded-2xl bg-white p-5 shadow">
          {done ? <p className="font-bold text-green-700">Ticket {done} created. Continue on WhatsApp so our team can reply.</p> : <>
            <div className="grid gap-3 sm:grid-cols-2">
              <input required className="field" placeholder="Your name" value={f.name} onChange={set('name')} />
              <input required className="field" placeholder="Mobile number" value={f.phone} onChange={set('phone')} />
              <input className="field" placeholder="Booking ID (optional)" value={f.booking} onChange={set('booking')} />
              <select className="field" value={f.category} onChange={set('category')}>
                {['Driver / vehicle issue', 'Billing / extra charges', 'Refund / cancellation', 'Website / technical issue', 'Other'].map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <textarea required rows={4} className="field mt-3" placeholder="Describe your issue" value={f.message} onChange={set('message')} />
            {error && <p role="alert" className="mt-2 text-sm font-bold text-red-600">{error}</p>}
            <button className="btn mt-3 w-full">Submit complaint</button></>}
        </form>
      </div>
    </section>
  )
}
