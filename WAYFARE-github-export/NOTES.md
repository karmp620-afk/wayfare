# WAYFARE — Project Notes

## 1. Original Idea & Goal
Build a simple, convenient, professional travel website so an individual traveler doesn't have to rely on travel agencies. Everything sits in one calm place:
- Learn about places & get **AI-based recommendations** by season, budget, and mood
- Check **weather** and **nearby spots** to visit
- Browse **hotels filtered by budget**
- Read **Google Maps–style reviews**
- Redirect directly to **official airline & railway websites** (zero middleman fees)
- Store **online airline boarding passes & train e-tickets** as digital passkeys

---

## 2. Final Design Decisions
- **Brand Name:** `WAYFARE`
- **Fonts:**
  - Headings / Wordmark: `Cormorant Garamond`
  - Body / UI Controls: `Plus Jakarta Sans`
  - PNRs / Codes / Flight Numbers: `JetBrains Mono`
- **Colour Palette (exact distribution):**
  - Overall background & Navbar: `#F7F4ED`
  - Logo & Primary CTA: `#19323A`
  - CTA Text: `#FFFFFF`
  - Cards: `#FFFEFB`
  - Secondary buttons & Sage band: `#849487`
  - Ratings & highlights: `#B99B69`
  - Borders: `#E5E0D6`
  - Main typography: `#29343A`
- **Layout Flow (Home Page):**
  1. Minimal Navbar (`Explore`, `Flights & Rail`, `Passkeys`, Currency selector, `My Trip`, `Plan a trip →`)
  2. Full-bleed Hero (*“Travel planning, elevated.”*) + overlapping search bar
  3. Split Story Band (*“Your personal travel advisor for the extraordinary.”*)
  4. Dark Petrol Band `#19323A` (2×2 core capabilities)
  5. Sage Interlude Band `#849487` (zero-commission promise)
  6. Destination Grid (*“Places worth your time”* — 10 curated places)
  7. 3-Step Process Band (*“Thoughtful travel, start to finish.”*) + dark footer

---

## 3. Destinations Included (10)
- **India (Domestic):** South Goa, Udaipur, Manali & Solang Valley, Alleppey Backwaters (Kerala)
- **International:** Kyoto, Interlaken (Swiss Alps), Amalfi Coast, Reykjavík & South Coast, Ubud (Bali), Paris

---

## 4. What Uses Live Data vs. Sample Data
| Feature | Source | Status |
|---|---|---|
| Weather & 5-day forecast | Open-Meteo API | Live online (seasonal fallback offline) |
| Currency conversion (150+ ISO) | Frankfurter API | Live online (static fallback offline) |
| Airline & Railway links | Direct official URLs | Live external links |
| Saved Passkeys, My Trip, Currency | Browser `localStorage` | Persisted locally on device |
| Hotels, Reviews, Fares, Sample Tickets | `src/data/destinations.js` | Representative demo data |
| AI Travel Companion | `src/utils/aiPlanner.js` | Local smart planner (swap with LLM API later) |

---

## 5. Quick Run Commands (Windows PowerShell)
```powershell
cd C:\Users\Admin\.gemini\antigravity\scratch\wayfarer
npm.cmd run dev     # Local preview at http://localhost:5173/
npm.cmd run build   # Production build into dist/
npm.cmd run preview # Preview production build with offline service worker
```

---

## 6. Key Files Quick Reference
- `index.html` — fonts, page title, PWA manifest
- `src/styles/index.css` — full design system, colour tokens, responsive layout
- `src/data/destinations.js` — destinations, spots, hotels, reviews, flights, rail portals, initial passkeys
- `src/data/currencies.js` — 150+ currencies + live FX fetch
- `src/utils/liveWeather.js` — Open-Meteo weather fetcher
- `src/utils/aiPlanner.js` — AI Travel Companion logic
- `src/components/` — Navbar, CurrencySelector, ExploreView, DestinationDetail, AIPlannerView, FlightsView, AirlineRedirectModal, PasskeyWalletView, QRCodePass, MyTripDrawer
- `public/images/` — hero photo + 10 destination photos
- `public/sw.js` & `public/manifest.webmanifest` — offline PWA setup

---

## 7. Future Upgrade Checklist
- [ ] Connect Google Places API for live hotels, attractions, and verified reviews
- [ ] Connect a real LLM API key for dynamic AI itineraries
- [ ] Add live flight/train search API (e.g., Amadeus)
- [ ] Add user login & cloud sync for cross-device passkeys and trip boards
- [ ] Rename folder from `wayfarer` to `wayfare` if desired
- [ ] Deploy live (e.g., Vercel, Netlify, or Cloudflare Pages)
