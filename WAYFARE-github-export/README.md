# WAYFARE — Personal AI Travel Companion & Passkey Wallet

An independent, agency-free travel web application designed for calm, simple, and professional trip planning. Discover destinations by season, inspect live weather and nearby attractions, filter hotels by budget, read Google Maps–style reviews, redirect directly to official airline and railway portals, and keep digital boarding passes & train e-tickets in an offline-ready passkey wallet.

---

## Features

- **Editorial Explore Home (`ExploreView`)**
  - Full-bleed hero with overlapping smart search dock (destination/vibe, season, max daily budget, domestic/international region).
  - 10 curated destinations with custom photography: **South Goa**, **Udaipur**, **Manali & Solang Valley**, **Alleppey Backwaters (Kerala)**, **Kyoto**, **Interlaken (Swiss Alps)**, **Amalfi Coast**, **Reykjavík & South Coast**, **Ubud (Bali)**, and **Paris**.
  - Season (`Winter`, `Spring`, `Summer`, `Autumn`) and vibe (`Culture`, `Nature`, `Beaches`, `Mountains`, `Romance`, `Food`, `Wellness`) filter chips.
- **Destination Detail Views (`DestinationDetail`)**
  - **Overview & Weather**: Live current weather and 5-day forecast via **Open-Meteo** (no API key required) with graceful fallback to curated seasonal snapshots, 12-month best-time strip, local facts, and packing checklist.
  - **Nearby Spots**: Curated attractions with distance, duration, entry fee, rating, direct Google Maps directions links, and **Save spot** toggle.
  - **Hotels by Budget**: Interactive nightly price slider + `Budget`, `Mid-range`, and `Luxury` tier chips, amenities, review snippets, and **Save stay** toggle.
  - **Google Maps–Style Reviews**: 5-star breakdown histogram, category filters (`Solo`, `Couples`, `Family`, `Budget`, `Food`), and direct link to live Google Maps reviews.
  - **Book Flights**: Route cards linked straight to official airline booking portals.
- **AI Travel Companion (`AIPlannerView`)**
  - Conversational local planner with quick prompts that interprets season, budget, destination, and mood to suggest matching destinations, weather briefs, hotel picks, and day-by-day itineraries with clickable cards.
- **Direct Flights & Rail Booking Hub (`FlightsView`)**
  - Searchable flight directory with stop filters and an official redirect confirmation modal (`AirlineRedirectModal`) showing fare estimates, baggage rules, and carrier URL — plus a one-click option to save a demo passkey to your wallet.
  - Trusted **Official Airline Portals**: IndiGo, Air India, ANA, SWISS, Emirates, Icelandair.
  - Trusted **Official Railway Portals**: IRCTC (Indian Railways), SBB Swiss Railways, JR Japan Rail, Trenitalia, SNCF Connect, Eurail.
- **Digital Passkey Wallet (`PasskeyWalletView`)**
  - Apple Wallet–style boarding passes for **airlines** and **trains** with perforated dividers, deterministic SVG QR passkeys (`QRCodePass`), PNR copy, fullscreen print/PDF modal, category filters, and an **Add Flight or Train Ticket** form.
  - Stored locally in your browser (`localStorage`).
- **My Trip Board (`MyTripDrawer`)**
  - Slide-over drawer gathering saved hotels, saved nearby spots, estimated nightly subtotal, and linked wallet passkeys — persisted in `localStorage` with print summary support.
- **Global Currency Selector (`CurrencySelector`)**
  - Searchable dropdown with **150+ ISO 4217 currencies**, popular currencies pinned at the top, and live FX conversion via the **Frankfurter API** (with static fallback when offline).
- **Offline-Ready PWA Support**
  - Includes `public/manifest.webmanifest`, `public/icon.svg`, and `public/sw.js` (registered in production builds) so the app shell and passkey wallet remain accessible offline.

---

## Design System

### Colour Palette
| Website Element | Hex |
|---|---|
| Overall background | `#F7F4ED` |
| Navbar | `#F7F4ED` |
| Logo | `#19323A` |
| Primary CTA | `#19323A` |
| CTA text | `#FFFFFF` |
| Cards | `#FFFEFB` |
| Secondary buttons & sage band | `#849487` |
| Ratings & highlights | `#B99B69` |
| Borders | `#E5E0D6` |
| Main typography | `#29343A` |

### Typography
- **Display & Headings**: `Cormorant Garamond` (Google Fonts)
- **Body & UI**: `Plus Jakarta Sans`
- **Codes / PNR / Flight Numbers**: `JetBrains Mono`

---

## Tech Stack

- **React 18** + **Vite 6**
- **Lucide React** icons
- Custom CSS design-token stylesheet (`src/styles/index.css`)
- **Open-Meteo API** (live weather) & **Frankfurter API** (live FX rates)
- Browser `localStorage` for saved passkeys, currency preference, and My Trip items
- Service Worker + Web App Manifest for PWA offline caching

---

## Getting Started

```bash
# 1. Navigate to the project folder
cd C:\Users\Admin\.gemini\antigravity\scratch\wayfarer

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Build for production
npm run build

# 5. Preview production build (enables service worker caching)
npm run preview
```

> **Windows PowerShell tip:** If execution policy blocks `npm.ps1`, run `npm.cmd install`, `npm.cmd run dev`, and `npm.cmd run build` instead.

---

## Project Structure

```text
wayfarer/
├── index.html                        # Fonts, PWA meta tags & page title
├── package.json                      # Scripts & dependencies (wayfare-travel)
├── vite.config.js                    # Vite configuration
├── public/
│   ├── icon.svg                      # App compass icon
│   ├── manifest.webmanifest          # PWA manifest
│   ├── sw.js                         # Offline caching service worker
│   └── images/                       # Editorial hero & 10 destination photos
└── src/
    ├── main.jsx                      # Entry point & service worker registration
    ├── App.jsx                       # App shell, state, routing & persistence
    ├── styles/
    │   └── index.css                 # Colour tokens, layout bands & responsive rules
    ├── data/
    │   ├── currencies.js             # 150+ ISO 4217 currencies + Frankfurter live FX
    │   └── destinations.js           # 10 destinations, flights, rail portals & passkeys
    ├── utils/
    │   ├── aiPlanner.js              # Local conversational travel planner engine
    │   └── liveWeather.js            # Open-Meteo live weather fetcher
    └── components/
        ├── Navbar.jsx                # Header nav, My Trip, currency & Plan a trip CTA
        ├── CurrencySelector.jsx      # Searchable global currency dropdown
        ├── ExploreView.jsx           # Editorial home layout & destination grid
        ├── DestinationDetail.jsx     # Tabbed overview, weather, spots, hotels, reviews, flights
        ├── AIPlannerView.jsx         # Interactive AI Travel Companion chat
        ├── FlightsView.jsx           # Direct airline & railway booking hub
        ├── AirlineRedirectModal.jsx  # Official airline redirect preview modal
        ├── PasskeyWalletView.jsx     # Flight & train digital ticket wallet
        ├── QRCodePass.jsx            # Deterministic SVG QR passkey generator
        └── MyTripDrawer.jsx          # Slide-over saved stays, spots & passkeys board
```

---

## Live Data vs. Demo Data

- **Live when online (graceful offline fallback):**
  - Weather forecasts via Open-Meteo (`src/utils/liveWeather.js`)
  - Exchange rates via Frankfurter API (`src/data/currencies.js`)
- **Representative curated preview data:**
  - Hotel nightly prices, flight fare estimates, Google Maps–style review snippets, sample preloaded boarding passes/train e-tickets, and the local rule-based AI planner (`src/utils/aiPlanner.js`).

### Next Steps for Production
- Connect **Google Places API** for real-time hotel availability, attractions, and verified Google reviews.
- Connect a live **LLM API** backend to power `AIPlannerView` with dynamic itinerary generation.
- Integrate flight/rail search APIs (e.g., Amadeus) and secure cloud sync/auth for cross-device passkeys.
