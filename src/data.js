export const WHATSAPP = '918178010713'
export const PHONE_DISPLAY = '+91 81780 10713'
export const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`

export const VEHICLES = [
  { name: 'WagonR / Swift', image: '/wagonr.jpeg', rate: 12, seats: 4, bags: 2, type: 'Hatchback', note: 'Best for solo or couple trips' },
  { name: 'Dzire / Amaze', image: '/dzire.jpeg', rate: 14, seats: 4, bags: 3, type: 'Sedan', note: 'Comfortable sedan for families of 4' },
  { name: 'Ertiga / Rumion', image: '/instacabcar.jpeg', rate: 16, seats: 6, bags: 3, type: 'SUV / MUV', note: 'Spacious 6-seater for family trips' },
  { name: 'Innova Crysta', image: '/innova.jpeg', rate: 22, seats: 7, bags: 4, type: 'Premium SUV', note: 'Premium comfort on long highways' },
  { name: 'Innova Hycross', image: '/hycross.jpeg', rate: 25, seats: 7, bags: 4, type: 'Premium Hybrid', note: 'Latest hybrid, top-class ride' },
  { name: 'Tempo Traveller', image: '/tempotraveller.jpeg', rate: 30, seats: 12, bags: 8, type: 'Group Van', note: 'Groups, weddings and pilgrimages' },
  { name: 'Urbania', image: '/urbania.jpeg', rate: 35, seats: 15, bags: 10, type: 'Luxury Van', note: 'Luxury group travel, 15 seats' },
]

// [name, lat, lng]
export const CITIES = [
  ['Delhi NCR',28.61,77.21],['Noida',28.57,77.32],['Greater Noida',28.47,77.50],['Ghaziabad',28.67,77.45],
  ['Meerut',28.98,77.71],['Lucknow',26.85,80.95],['Kanpur',26.45,80.35],['Agra',27.18,78.01],
  ['Mathura',27.49,77.67],['Vrindavan',27.58,77.70],['Aligarh',27.88,78.08],['Bareilly',28.37,79.43],
  ['Moradabad',28.84,78.78],['Gorakhpur',26.76,83.37],['Varanasi',25.32,82.97],['Prayagraj',25.44,81.85],
  ['Ayodhya',26.80,82.20],['Jhansi',25.45,78.57],['Jaipur',26.91,75.79],['Jodhpur',26.24,73.02],
  ['Udaipur',24.58,73.68],['Kota',25.18,75.83],['Ajmer',26.45,74.64],['Bikaner',28.02,73.31],
  ['Chandigarh',30.73,76.78],['Mohali',30.70,76.72],['Ludhiana',30.90,75.86],['Jalandhar',31.33,75.58],
  ['Amritsar',31.63,74.87],['Patiala',30.34,76.39],['Bathinda',30.21,74.95],['Dehradun',30.32,78.03],
  ['Haridwar',29.95,78.16],['Rishikesh',30.09,78.27],['Haldwani',29.22,79.51],['Roorkee',29.85,77.89],
  ['Patna',25.59,85.14],['Muzaffarpur',26.12,85.39],['Gaya',24.80,85.00],['Darbhanga',26.15,85.90],
].map(([name, lat, lng]) => ({ name, lat, lng }))

const rad = (d) => (d * Math.PI) / 180
// Straight-line distance x 1.25 road factor = approximate driving distance
export function roadKm(a, b) {
  if (!a || !b) return 0
  const R = 6371
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2
  return Math.max(5, Math.round(2 * R * Math.asin(Math.sqrt(h)) * 1.25))
}

export const FAQS = [
  ['What is a one-way cab?', 'You pay only for the distance from pickup to drop. You are not charged for the driver\'s empty return trip, so long-distance travel costs far less than a round trip.'],
  ['What is included in the fare?', 'Fuel, driver, base fare and GST are included. Tolls, state taxes, parking and night halt charges are extra unless confirmed in writing on WhatsApp.'],
  ['Is the fare shown final?', 'The website shows an estimate based on approximate road distance. Our team confirms the final fare on WhatsApp before your trip is confirmed.'],
  ['How do I cancel or reschedule?', 'Cancellation is free for requests made at least 1 hour before pickup. For later changes, contact our team on WhatsApp to confirm any applicable charges.'],
  ['Do you provide outstation round trips?', 'Yes. Round trips are billed on a minimum of 250 km per day. Select Round Trip and add your return date.'],
  ['Are your drivers verified?', 'Every driver has a valid licence, police verification and training in safe highway driving.'],
]
