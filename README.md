# Instacab – Cab Booking Website

Stack: React (Vite) + Tailwind CSS + Supabase

## Setup
1. `npm install`
2. Create a Supabase project, open SQL Editor and run `supabase/schema.sql`
3. Supabase > Authentication > Users > Add user (this is your admin login)
4. Copy `.env.example` to `.env` and fill in your Supabase URL and anon key
5. `npm run dev` → open http://localhost:5173 (admin panel at /admin)
6. `npm run build` for production (add a rewrite of all routes to index.html on your host)

## Flow
Booking form → saved in Supabase `bookings` → WhatsApp opens on +91 81780 10713 with all details → visible in /admin.
Distance is approximate (city coordinates × 1.25 road factor). For exact road distance, plug in Google Distance Matrix API in `src/data.js`.
WhatsApp number and rates: `src/data.js`.
