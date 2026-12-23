# Auto Repair Booking Website: "Job Card" Starter

A finished booking website for an independent repair shop or a mechanic with one bay, booking check-ups and services by the visit, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Third Bay Motors**, a fictional repair shop in Columbus, Ohio (America/New_York, USD, en-US).

A website that starts with what the car is doing. The first screen puts the visitor under a car on a lift and asks one question, with six answers in very large type. The answer they pick is written on a job card with the visit it needs, the minutes in the bay and the price, and the card goes into the booking with whatever they ticked and typed on it. Further down, prices are painted on a yellow block wall, a day in the bay is marked to scale on a steel post, and the parts of one wheel lie on a bench in the order they come off.

- **First screen**: “What’s it doing?”, six lines to pick from, and a job card that fills itself in from your own services, minutes and prices. Visitors tick when it happens and write which car, and Book takes it all along.
- **What a visit costs**: every service painted on a yellow wall, the whole line leads to its booking.
- **If it stays for the day**: seven moments from handing over the key to driving home, marked to scale. While you are open, a yellow mark shows the time at your shop.
- **One corner of your car**: lug nuts, wheel, caliper, pads, rotor and hub, each explained in a sentence.
- **We call before we do anything**: what you say on the phone and what the driver can answer.
- **Online booking**: One booking is one car in one bay. It is confirmed straight away, and the price is the price of the visit. Anything you find is quoted separately, by phone, before you do it. A day and time, contact details, an optional note and an emailed 6-digit code; the time is confirmed as soon as the code is entered.
- **The owner dashboard** at `/admin/`: visits, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Primer grey, card white, black steel and safety yellow. IBM Plex Sans Condensed set large, IBM Plex Mono for whatever is typed on the card. Photographs of one plain white car, one lift and real used parts, in daylight.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The page claims no certificate, licence, manufacturer’s approval, warranty, years in business, ratings or reviews. If your state or city requires a registration number or a written estimate notice, add it in your own words before you publish.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (USD, en-US here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| Diagnostic Check | 45 min | 15 min | $95 |
| Brake Inspection | 30 min | 10 min | $45 |
| Oil & Filter Service | 40 min | 10 min | $79 |
| Battery & Charging Check | 20 min | 10 min | $25 |
| Full Service | 180 min | 0 min | from $289 |
| Pre-Purchase Inspection | 75 min | 15 min | $160 |

Hours: Monday 08:00–17:00 · Tuesday 08:00–17:00 · Wednesday 08:00–17:00 · Thursday 08:00–17:00 · Friday 08:00–17:00 · Saturday 08:00–12:00. Times every 30 minutes, 12 hours' notice, up to 45 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5423
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
