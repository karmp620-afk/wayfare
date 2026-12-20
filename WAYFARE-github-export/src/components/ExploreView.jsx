import React from 'react';
import {
  Search,
  Sparkles,
  Sun,
  Cloud,
  CloudRain,
  Moon,
  Snowflake,
  Star,
  MapPin,
  BedDouble,
  Plane,
  Ticket,
  ArrowUpRight,
  Calendar,
  Compass,
  ShieldCheck,
} from 'lucide-react';
import { SEASONS, VIBES, formatMoney } from '../data/destinations';

export function WeatherIcon({ type, size = 18 }) {
  switch (type) {
    case 'sun':
      return <Sun size={size} style={{ color: '#b99b69' }} />;
    case 'cloud':
    case 'partly':
      return <Cloud size={size} style={{ color: '#5c7076' }} />;
    case 'rain':
      return <CloudRain size={size} style={{ color: '#4e6b73' }} />;
    case 'snow':
      return <Snowflake size={size} style={{ color: '#5c7076' }} />;
    case 'moon':
      return <Moon size={size} style={{ color: '#19323a' }} />;
    default:
      return <Sun size={size} style={{ color: '#b99b69' }} />;
  }
}

export default function ExploreView({
  destinations,
  allCount,
  currency,
  heroImage,
  filters,
  onFilterChange,
  onSelectDestination,
  onNavigate,
  onQuickAI,
}) {
  const scrollToPlaces = () => {
    document.getElementById('destinations-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* 1. Monumental Full-Bleed Editorial Hero */}
      <section className="hero-editorial">
        <img
          src={heroImage}
          alt="Scenic coastal mountain village overlooking sunlit turquoise sea"
          className="hero-editorial-bg"
        />
        <div className="hero-editorial-scrim" />
        <div className="hero-editorial-inner">
          <div className="hero-pill-eyebrow">
            <span className="hero-dot" />
            AI-guided travel · Zero agency fees
          </div>

          <h1 className="hero-editorial-title">
            Travel planning, <em>elevated.</em>
          </h1>

          <div className="hero-value-strip">
            <span>Seasonal AI Picks</span>
            <span>Live Weather &amp; Spots</span>
            <span>Budget Hotels &amp; Reviews</span>
            <span>Direct Airline &amp; Rail Passkeys</span>
          </div>

          <div className="hero-editorial-actions">
            <button className="hero-btn-light" onClick={() => onNavigate('ai')}>
              Plan Your Journey
            </button>
            <button className="hero-btn-outline" onClick={scrollToPlaces}>
              Explore Destinations
            </button>
          </div>
        </div>
      </section>

      {/* Overlapping Crisp Search Dock (#FFFEFB Card, #E5E0D6 Border) */}
      <div className="hero-search-dock">
        <form
          className="search-bar"
          onSubmit={(e) => {
            e.preventDefault();
            scrollToPlaces();
          }}
        >
          <div className="search-field">
            <label className="search-label" htmlFor="search-q">Destination or mood</label>
            <input
              id="search-q"
              className="search-input"
              type="text"
              placeholder="Kyoto, Paris, Kerala, quiet beach..."
              value={filters.query}
              onChange={(e) => onFilterChange({ query: e.target.value })}
            />
          </div>

          <div className="search-field">
            <label className="search-label" htmlFor="search-season">Season</label>
            <select
              id="search-season"
              className="search-select"
              value={filters.season}
              onChange={(e) => onFilterChange({ season: e.target.value })}
            >
              {SEASONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label} ({s.months})
                </option>
              ))}
            </select>
          </div>

          <div className="search-field">
            <label className="search-label" htmlFor="search-budget">Daily budget</label>
            <select
              id="search-budget"
              className="search-select"
              value={filters.maxBudget}
              onChange={(e) => onFilterChange({ maxBudget: Number(e.target.value) })}
            >
              <option value={999999}>Any budget</option>
              <option value={5000}>Under {formatMoney(5000, currency)} / day</option>
              <option value={12000}>Under {formatMoney(12000, currency)} / day</option>
              <option value={18000}>Under {formatMoney(18000, currency)} / day</option>
            </select>
          </div>

          <div className="search-field">
            <label className="search-label" htmlFor="search-region">Region</label>
            <select
              id="search-region"
              className="search-select"
              value={filters.region}
              onChange={(e) => onFilterChange({ region: e.target.value })}
            >
              <option value="all">Everywhere</option>
              <option value="Domestic">Domestic (India)</option>
              <option value="International">International</option>
            </select>
          </div>

          <button type="submit" className="search-submit">
            <Search size={16} />
            <span>Explore</span>
          </button>
        </form>
      </div>

      {/* 2. Editorial Split Story Band (#F7F4ED) */}
      <section className="story-band">
        <div className="container story-grid">
          <div>
            <h2 className="story-heading">
              Your personal travel advisor for the <em>extraordinary.</em>
            </h2>
            <p className="story-copy">
              WAYFARE gives every solo traveler what agencies usually charge for: tailored seasonal
              recommendations, live weather briefs, curated nearby spots, budget-matched stays with
              Google Maps reviews, direct airline &amp; rail portals, and a calm offline passkey
              wallet.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button className="editorial-btn" onClick={() => onNavigate('ai')}>
                <Sparkles size={14} /> Ask WAYFARE AI
              </button>
              <button className="editorial-btn editorial-btn-sage" onClick={() => onNavigate('passkeys')}>
                <Ticket size={14} /> Open Passkey Wallet
              </button>
            </div>
          </div>

          <div className="story-photo-frame">
            <img src="/images/swiss-alps.jpg" alt="Alpine valley in Interlaken, Switzerland" />
          </div>
        </div>
      </section>

      {/* 3. Deep Midnight Petrol Feature Band (#19323A) */}
      <section className="dark-band">
        <div className="container dark-band-grid">
          <div>
            <div className="dark-eyebrow">The best trips feel effortless.</div>
            <h2 className="dark-heading">
              The right trip isn’t just planned — it’s <em>designed.</em>
            </h2>
            <p className="dark-copy">
              From finding the right season to boarding your flight or train with a single QR
              passkey, every detail sits together quietly in one uncluttered space.
            </p>
            <button className="dark-btn" onClick={scrollToPlaces}>
              Explore Destinations
            </button>
          </div>

          <div className="dark-features-grid">
            <button className="dark-feature-card" onClick={() => onNavigate('ai')}>
              <Compass size={22} strokeWidth={1.6} className="dark-feature-icon" />
              <h3 className="dark-feature-title">Seasonal AI Guidance</h3>
              <p className="dark-feature-text">
                Share your month, comfort budget, and mood to receive realistic day-by-day plans and
                packing notes instantly.
              </p>
            </button>

            <button
              className="dark-feature-card"
              onClick={() => {
                if (destinations[0]) onSelectDestination(destinations[0].id, 'hotels');
              }}
            >
              <BedDouble size={22} strokeWidth={1.6} className="dark-feature-icon" />
              <h3 className="dark-feature-title">Stays by Budget &amp; Reviews</h3>
              <p className="dark-feature-text">
                Slide your nightly price in any of 150+ currencies and read Google Maps–style
                traveler reviews before you choose.
              </p>
            </button>

            <button className="dark-feature-card" onClick={() => onNavigate('flights')}>
              <Plane size={22} strokeWidth={1.6} className="dark-feature-icon" />
              <h3 className="dark-feature-title">Direct Airline &amp; Rail Links</h3>
              <p className="dark-feature-text">
                Skip hidden markups — click straight through to official sites like IndiGo, Air
                India, ANA, SWISS, IRCTC, and SBB.
              </p>
            </button>

            <button className="dark-feature-card" onClick={() => onNavigate('passkeys')}>
              <ShieldCheck size={22} strokeWidth={1.6} className="dark-feature-icon" />
              <h3 className="dark-feature-title">Offline Digital Passkey</h3>
              <p className="dark-feature-text">
                Keep airline boarding passes and train e-tickets ready with crisp QR passkeys saved
                privately on your device.
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Muted Sage Editorial Interlude Band (#849487) */}
      <section className="sage-band">
        <div className="container">
          <h2 className="sage-quote">
            WAYFARE specializes in <em>curated journeys</em> across every season and budget.
          </h2>
          <div className="sage-cols">
            <p style={{ margin: 0 }}>
              Every destination brings together live Open-Meteo weather, best-month calendars,
              nearby attractions with Google Maps directions, and honest budget breakdowns — so you
              always know what to expect before booking.
            </p>
            <p style={{ margin: 0 }}>
              Whether you’re planning a quiet ₹4,000/day winter escape in South Goa or a spring week
              in Kyoto and Paris, every booking redirect sends you straight to the official carrier
              with zero commission.
            </p>
          </div>
        </div>
      </section>

      {/* 5. “Places worth your time” Curated Destination Grid */}
      <section className="section" id="destinations-section" style={{ padding: '44px 0 32px', margin: 0 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                {filters.season === 'all' ? (
                  <>
                    Places <em style={{ fontStyle: 'italic', fontWeight: 400, color: '#849487' }}>worth</em> your time
                  </>
                ) : (
                  `Top picks for ${SEASONS.find((s) => s.id === filters.season)?.label} travel`
                )}
              </h2>
              <p className="section-desc">
                Showing {destinations.length} of {allCount} destinations — click any place for live
                weather, nearby spots, budget hotels, Google reviews &amp; direct flights.
              </p>
            </div>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() =>
                onQuickAI(
                  filters.season === 'all'
                    ? 'Recommend the best destination for a relaxed 5-day trip'
                    : `Recommend the best ${filters.season} trips for my budget`
                )
              }
            >
              <Sparkles size={14} style={{ color: '#b99b69' }} />
              Ask AI to pick for me
            </button>
          </div>

          <div className="filter-strip">
            <div className="chip-group" role="group" aria-label="Filter by season">
              {SEASONS.map((s) => (
                <button
                  key={s.id}
                  className={`chip ${filters.season === s.id ? 'active' : ''}`}
                  onClick={() => onFilterChange({ season: s.id })}
                >
                  <Calendar size={13} />
                  {s.label}
                </button>
              ))}
            </div>

            <div className="chip-group" role="group" aria-label="Filter by travel vibe">
              {VIBES.slice(0, 6).map((v) => (
                <button
                  key={v}
                  className={`chip chip-soft ${filters.vibe === v ? 'active' : ''}`}
                  onClick={() => onFilterChange({ vibe: v })}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {destinations.length === 0 ? (
            <div className="empty-state">
              <h3 className="font-display" style={{ fontSize: 26, margin: '0 0 8px' }}>
                No exact matches for those filters
              </h3>
              <p style={{ color: 'var(--text-secondary)', margin: '0 0 18px' }}>
                Try widening your season or budget filter, or ask WAYFARE AI for a custom pick.
              </p>
              <button
                className="btn btn-primary btn-sm"
                onClick={() =>
                  onFilterChange({ query: '', season: 'all', vibe: 'All', region: 'all', maxBudget: 999999 })
                }
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="dest-grid">
              {destinations.map((dest) => {
                const seasonMatch =
                  filters.season !== 'all' && dest.bestSeasons.includes(filters.season);
                return (
                  <article
                    key={dest.id}
                    className="dest-card"
                    onClick={() => onSelectDestination(dest.id, 'overview')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') onSelectDestination(dest.id, 'overview');
                    }}
                  >
                    <div className="dest-media">
                      <img src={dest.image} alt={`${dest.name}, ${dest.country}`} loading="lazy" />
                      <div className="dest-top-badges">
                        <span className="pill-glass">
                          <WeatherIcon type={dest.weather.icon} size={13} />
                          {dest.weather.tempC}°C · {dest.weather.condition}
                        </span>
                        {seasonMatch ? (
                          <span className="pill-glass dest-match">Best Season</span>
                        ) : (
                          <span className="pill-glass">{dest.idealDays}</span>
                        )}
                      </div>
                    </div>

                    <div className="dest-body">
                      <div className="dest-header-row">
                        <h3 className="dest-name">{dest.name}</h3>
                        <span className="dest-rating" title="Sample Google Maps rating">
                          <Star size={14} fill="#b99b69" stroke="#b99b69" />
                          {dest.rating}
                        </span>
                      </div>

                      <p className="dest-country">
                        <MapPin size={12} style={{ verticalAlign: '-1px', marginRight: 3 }} />
                        {dest.country} · {dest.region} · {dest.reviewCount.toLocaleString()} reviews
                      </p>

                      <p className="dest-tagline">{dest.tagline}</p>

                      <div className="dest-tags">
                        {dest.vibes.slice(0, 3).map((v) => (
                          <span key={v} className="tag">{v}</span>
                        ))}
                      </div>

                      <div className="dest-footer">
                        <div>
                          <span className="price-label">Avg. daily budget</span>
                          <span className="price-value">
                            {formatMoney(dest.dailyBudgetINR, currency)}
                            <span style={{ fontWeight: 500, fontSize: 12, color: 'var(--text-muted)' }}> / day</span>
                          </span>
                        </div>
                        <span className="season-fit">
                          Explore
                          <ArrowUpRight size={15} />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 6. 3-Step Process Band — “Thoughtful travel, start to finish.” */}
      <section className="process-band">
        <div className="container process-grid">
          <div>
            <h2 className="story-heading" style={{ marginBottom: 14 }}>
              Thoughtful travel, <em>start to finish.</em>
            </h2>
            <p className="story-copy" style={{ marginBottom: 24 }}>
              Everything a traditional agency handles is organized into three simple steps — always
              transparent, always in your hands.
            </p>
            <button className="editorial-btn" onClick={() => onNavigate('ai')}>
              Start Your Plan
            </button>
          </div>

          <div>
            <div className="process-step">
              <div className="process-num">01 / Share your vision</div>
              <h3 className="process-title">Pick your season, vibe &amp; budget</h3>
              <p className="process-text">
                Use the smart search bar or ask WAYFARE AI for places matched to your weather
                preference, trip length, and local currency.
              </p>
            </div>
            <div className="process-step">
              <div className="process-num">02 / Compare &amp; book direct</div>
              <h3 className="process-title">Verify hotels, reviews &amp; official fares</h3>
              <p className="process-text">
                Save favorite stays and nearby spots to My Trip, check Google Maps–style reviews,
                and redirect straight to official airline or rail websites.
              </p>
            </div>
            <div className="process-step">
              <div className="process-num">03 / Carry your passkey</div>
              <h3 className="process-title">Board smoothly with offline tickets</h3>
              <p className="process-text">
                Store every flight boarding pass and train e-ticket right inside WAYFARE Passkeys
                with crisp QR passkeys and print-ready views.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
