import { useState } from 'react'
import BookingForm from '../components/BookingForm.jsx'
import { CITIES, FAQS, VEHICLES, roadKm, waLink } from '../data.js'

const POPULAR_ROUTES = [
  ['Delhi NCR', 'Agra'],
  ['Noida', 'Jaipur'],
  ['Delhi NCR', 'Haridwar'],
  ['Delhi NCR', 'Jaipur'],
  ['Chandigarh', 'Amritsar'],
  ['Lucknow', 'Varanasi'],
]

const TOUR_IDEAS = [
  ['Agra Heritage Day', '1 day', 'Delhi NCR · Agra · Delhi NCR'],
  ['Golden Triangle', '3 days', 'Delhi NCR · Agra · Jaipur · Delhi NCR'],
  ['Jaipur Weekend', '2 days', 'Delhi NCR · Jaipur · Delhi NCR'],
  ['Braj Temple Trail', '1 day', 'Delhi NCR · Mathura · Vrindavan · Delhi NCR'],
  ['Haridwar & Rishikesh', '2 days', 'Delhi NCR · Haridwar · Rishikesh · Delhi NCR'],
  ['Amritsar Heritage Visit', '2 days', 'Chandigarh · Amritsar · Chandigarh'],
  ['Ayodhya Pilgrimage', '2 days', 'Lucknow · Ayodhya · Lucknow'],
  ['Kashi & Prayagraj', '3 days', 'Varanasi · Prayagraj · Varanasi'],
  ['Rajasthan City Trail', '4 days', 'Jaipur · Jodhpur · Udaipur'],
  ['Udaipur Getaway', '3 days', 'Jaipur · Udaipur · Jaipur'],
]

const RIDE_OPTIONS = [
  {
    title: 'Local rentals',
    description: 'Book a chauffeur-driven cab for meetings, errands or shopping. Pick a 4-, 8- or 12-hour rental and request multiple stops to fit your day.',
    features: ['4 / 8 / 12-hour options', 'Cab at your disposal', 'Multiple stops'],
  },
  {
    title: 'Airport transfers',
    description: 'Arrange your airport pickup or drop in advance. We help plan a dependable ride with a courteous chauffeur, so you can focus on your flight.',
    features: ['Airport pickups and drops', 'Advance booking', 'Courteous chauffeurs'],
  },
  {
    title: 'Roundtrip cabs',
    description: 'Enjoy a comfortable return ride from your doorstep with a courteous, experienced chauffeur. Plan a relaxed trip with stops along the way.',
    features: ['Expert chauffeurs', 'Comfort-focused rides', 'Multiple stops'],
  },
  {
    title: 'One-way drops',
    description: 'Choose from a network of 15 lakh one-way routes. Pay for the one-way journey instead of an empty return; check route availability and fare details before booking.',
    features: ['15 lakh routes', 'One-way trip fare', 'Fare details upfront'],
  },
]

function routeStartingFare(from, to) {
  const pickup = CITIES.find((city) => city.name === from)
  const drop = CITIES.find((city) => city.name === to)
  const minimumKm = Math.max(roadKm(pickup, drop), 130)
  return Math.round(minimumKm * VEHICLES[0].rate)
}

export default function Home() {
  const [vehicle, setVehicle] = useState(VEHICLES[0].name)
  const [selectedRoute, setSelectedRoute] = useState(null)

  return (
    <main>
      <section id="book" className="hero-surface text-white">
        <div className="mx-auto max-w-5xl px-4 py-6 md:py-9">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">Airport &amp; Outstation Cabs</h1>
            <p className="mt-2 text-base text-slate-200 sm:text-lg">Check your fare estimate before you book.</p>
          </div>
          <div className="mx-auto mt-5 max-w-3xl">
            <BookingForm vehicle={vehicle} onVehicleChange={setVehicle} selectedRoute={selectedRoute} />
          </div>
          <p className="mt-4 text-center text-sm font-bold text-white">
            Verified drivers <span className="mx-1.5 text-brand" aria-hidden="true">•</span>
            Clean cars <span className="mx-1.5 text-brand" aria-hidden="true">•</span>
            24x7 support
          </p>
        </div>
      </section>

      <section id="fleet" className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <div className="mb-6">
          <p className="text-sm font-extrabold uppercase tracking-[.16em] text-brand">Choose your ride</p>
          <h2 className="mt-1 text-2xl font-extrabold md:text-3xl">Cars &amp; per-km rates</h2>
          <p className="mt-2 text-sm text-slate-600">One-way minimum billing: 130 km. Tolls, state tax and parking are extra.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {VEHICLES.map((car) => (
            <article key={car.name} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <img src={car.image} alt={`${car.name} cab`} className="h-28 w-full object-cover sm:h-40" loading="lazy" />
              <div className="p-3 sm:p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{car.type}</p>
                <h3 className="mt-1 text-base font-extrabold sm:text-lg">{car.name}</h3>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-1">
                  <span className="text-sm text-slate-600">{car.seats} seats</span>
                  <span className="text-lg font-extrabold text-ink">₹{car.rate}<span className="text-sm font-bold text-slate-500">/km</span></span>
                </div>
                <button type="button" onClick={() => {
                  setVehicle(car.name)
                  document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })
                }} className="btn mt-3 min-h-11 w-full !py-2.5">Book</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="routes" className="bg-mist py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-extrabold md:text-3xl">Popular routes &amp; starting fares</h2>
          <p className="mt-2 text-sm text-slate-600">Approximate one-way estimates in a Hatchback. Final fare is confirmed on WhatsApp; tolls and taxes extra.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR_ROUTES.map(([from, to]) => (
              <button key={`${from}-${to}`} type="button" onClick={() => {
                setSelectedRoute({ from, to })
                document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })
              }} className="flex min-h-12 w-full items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-brand">
                <span className="font-bold">{from} <span className="text-brand" aria-hidden="true">→</span> {to}</span>
                <span className="shrink-0 text-sm font-extrabold">From ₹{routeStartingFare(from, to).toLocaleString('en-IN')}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <div className="mb-6">
          <p className="text-sm font-extrabold uppercase tracking-[.16em] text-brand">Ride options</p>
          <h2 className="mt-1 text-2xl font-extrabold md:text-3xl">Pick the trip that fits</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {RIDE_OPTIONS.map(({ title, description, features }) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {features.map((feature) => <li key={feature} className="rounded-full bg-mist px-3 py-1.5 text-xs font-bold">{feature}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="local-fares" className="bg-mist py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm font-extrabold uppercase tracking-[.16em] text-brand">Local rentals</p>
          <h2 className="mt-1 text-2xl font-extrabold md:text-3xl">Hourly cab fare board</h2>
          <p className="mt-2 text-sm text-slate-600">View starting fares for different cars and rental durations.</p>
          <details className="fare-board-toggle mt-5">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3 font-extrabold shadow-sm">
              <span>Show local rental rates</span>
              <span className="text-2xl leading-none text-brand" aria-hidden="true">
                <span className="fare-board-plus">+</span>
                <span className="fare-board-minus">−</span>
              </span>
            </summary>
            <div className="pt-4">
              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-ink p-2" role="region" aria-label="Scrollable hourly cab fare board" tabIndex="0">
                <img
                  src="/board.jpeg"
                  alt="Hourly local cab fare board showing starting rates by car type and rental duration"
                  width="1600"
                  height="936"
                  className="block h-auto w-[960px] max-w-none rounded-lg lg:w-full lg:max-w-full"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-600">On mobile, swipe the board sideways to read all fares. Open the full-size image to zoom in.</p>
                <a href="/board.jpeg" target="_blank" rel="noreferrer" className="inline-flex min-h-11 shrink-0 items-center font-extrabold text-ink underline underline-offset-2">Open full-size board</a>
              </div>
            </div>
          </details>
        </div>
      </section>

      <section className="bg-mist py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-extrabold md:text-3xl">A few more reasons to ride with us</h2>
          <div className="mt-6 grid justify-items-center gap-4 sm:grid-cols-3">
            {[
              ['/verified.jpeg', 'Verified drivers'],
              ['/details.jpeg', 'Fare details upfront'],
              ['/cancel.jpeg', 'Free cancellation'],
            ].map(([image, alt]) => (
              <img key={image} src={image} alt={alt} className="h-auto w-full max-w-[220px] rounded-xl md:max-w-[240px]" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <h2 className="text-2xl font-extrabold md:text-3xl">What sets Instacab apart?</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            ['Clean and hygienic cars', '/clean.jpeg'],
            ['Transparent billing', '/billing.jpeg'],
            ['Expert chauffeurs', '/expert.jpeg'],
            ['City network', '/city.jpeg'],
          ].map(([benefit, image]) => (
            <img key={benefit} src={image} alt={benefit} className="h-auto w-full rounded-xl" loading="lazy" />
          ))}
        </div>
      </section>

      <section id="tours" className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <div className="mb-6">
          <p className="text-sm font-extrabold uppercase tracking-[.16em] text-brand">Plan a getaway</p>
          <h2 className="mt-1 text-2xl font-extrabold md:text-3xl">Road trip ideas</h2>
          <p className="mt-2 text-sm text-slate-600">Original itinerary suggestions. Ask us for vehicle availability and a trip quote.</p>
        </div>
        <details className="rounded-xl border border-slate-200">
          <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 px-4 font-extrabold">
            Browse 10 trip ideas <span className="text-brand" aria-hidden="true">+</span>
          </summary>
          <div className="grid gap-3 border-t border-slate-200 p-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOUR_IDEAS.map(([name, days, route]) => (
              <article key={name} className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-extrabold">{name}</h3>
                  <span className="shrink-0 rounded-full bg-mist px-2.5 py-1 text-xs font-bold">{days}</span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{route}</p>
                <a href={waLink(`Hi Instacab, please share a cab quote for the ${name} itinerary: ${route}.`)} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm font-extrabold text-ink hover:text-brand">Ask for a quote <span className="ml-1" aria-hidden="true">→</span></a>
              </article>
            ))}
          </div>
        </details>
      </section>

      <section id="how" className="bg-ink py-10 text-white md:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-extrabold md:text-3xl">How to book</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ['/step1.jpeg', 'Step 1: Plan your ride'],
              ['/step2.jpeg', 'Step 2: Check the fare'],
              ['/step3.jpeg', 'Step 3: Confirm booking'],
            ].map(([image, alt]) => (
              <li key={image}>
                <img src={image} alt={alt} className="mx-auto block h-auto w-full max-w-[220px] rounded-2xl md:max-w-[240px]" loading="lazy" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <h2 className="text-2xl font-extrabold md:text-3xl">Frequently asked questions</h2>
        <div className="mt-5 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
          {FAQS.map(([question, answer]) => (
            <details key={question} className="py-4">
              <summary className="cursor-pointer font-bold">{question}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-brand px-4 py-9 text-center text-ink">
        <h2 className="text-2xl font-extrabold">Your next trip is just a call away</h2>
        <p className="mt-2">Call us anytime: <a className="font-extrabold text-green-800 underline underline-offset-2" href="tel:+918178010713">+91 81780 10713</a></p>
      </section>
    </main>
  )
}
