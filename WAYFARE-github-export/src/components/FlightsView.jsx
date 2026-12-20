import React, { useState } from 'react';
import { Plane, TrainFront, ExternalLink, Search, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { ALL_FLIGHTS, OFFICIAL_AIRLINES, OFFICIAL_RAIL_PORTALS, formatMoney } from '../data/destinations';

export default function FlightsView({ currency, onBookFlight, onSelectDestination }) {
  const [query, setQuery] = useState('');
  const [stopFilter, setStopFilter] = useState('All');

  const filtered = ALL_FLIGHTS.filter((fl) => {
    const q = query.toLowerCase();
    const matchesQuery =
      !q ||
      fl.destinationName.toLowerCase().includes(q) ||
      fl.country.toLowerCase().includes(q) ||
      fl.airline.toLowerCase().includes(q) ||
      fl.fromCity.toLowerCase().includes(q) ||
      fl.to.toLowerCase().includes(q);
    const matchesStop =
      stopFilter === 'All' ||
      (stopFilter === 'Non-stop' && fl.stops === 'Non-stop') ||
      (stopFilter === '1 stop' && fl.stops.includes('1 stop'));
    return matchesQuery && matchesStop;
  });

  return (
    <main className="container" style={{ paddingTop: 28 }}>
      <div className="section-header">
        <div>
          <h1 className="section-title">Book directly with airlines &amp; rail</h1>
          <p className="section-desc">
            Transparent fare estimates with zero agency fees — every button takes you straight to the official airline or railway website.
          </p>
        </div>
        <span className="pill-glass" style={{ background: 'var(--status-ok-soft)', color: 'var(--status-ok)' }}>
          <ShieldCheck size={14} /> Direct Official Redirects
        </span>
      </div>

      {/* Filter Row */}
      <div className="budget-control-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 240 }}>
          <Search size={17} style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Search destination, city, airport code (GOI, KIX, CDG, DPS), or airline..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ border: 'none', outline: 'none', width: '100%', fontSize: 14.5, background: 'transparent' }}
          />
        </div>
        <div className="chip-group">
          {['All', 'Non-stop', '1 stop'].map((s) => (
            <button
              key={s}
              className={`chip ${stopFilter === s ? 'active' : ''}`}
              onClick={() => setStopFilter(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Flights List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 48 }}>
        {filtered.length === 0 ? (
          <div className="empty-state">
            <h3 className="font-display" style={{ fontSize: 22, margin: '0 0 8px' }}>No flights match that search</h3>
            <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Try clearing the search box or switching the stop filter.</p>
          </div>
        ) : (
          filtered.map((fl) => (
            <div key={fl.id} className="flight-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="airline-logo" style={{ background: fl.color }}>
                  {fl.code}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{fl.airline}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                    {fl.flightNo} · {fl.baggage}
                  </div>
                </div>
              </div>

              <div className="route-line">
                <div>
                  <div className="route-time">{fl.dep}</div>
                  <div className="route-code">{fl.from} · {fl.fromCity}</div>
                </div>
                <div className="route-track">
                  <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-muted)' }}>{fl.duration}</div>
                  <div className="route-track-bar" />
                  <div style={{ fontSize: 11.5, color: 'var(--accent-primary)', fontWeight: 600 }}>{fl.stops}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="route-time">{fl.arr}</div>
                  <button
                    onClick={() => onSelectDestination(fl.destinationId, 'overview')}
                    style={{ fontSize: 12, color: 'var(--accent-warm)', fontWeight: 600, padding: 0 }}
                    title={`Explore ${fl.destinationName}`}
                  >
                    {fl.to} · {fl.destinationName}
                  </button>
                </div>
              </div>

              <div>
                <span className="price-label">Sample one-way fare</span>
                <span className="price-value" style={{ fontSize: 18 }}>
                  {formatMoney(fl.priceINR, currency)}
                </span>
              </div>

              <button
                className="btn btn-primary btn-sm"
                onClick={() => onBookFlight(fl)}
              >
                <Plane size={13} />
                Official Site
                <ExternalLink size={12} />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Official Airlines Directory */}
      <section className="section">
        <div className="section-header" style={{ marginBottom: 16 }}>
          <div>
            <h2 className="section-title" style={{ fontSize: 28 }}>Trusted official airline portals</h2>
            <p className="section-desc">Jump directly to carrier websites for bookings, web check-in, and PNR updates.</p>
          </div>
        </div>

        <div className="grid-3">
          {OFFICIAL_AIRLINES.map((a) => (
            <a
              key={a.name}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pillar-card"
              style={{ alignItems: 'center', justifyContent: 'space-between' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="airline-logo" style={{ background: a.color }}>
                  {a.code}
                </div>
                <div>
                  <div className="pillar-title" style={{ margin: 0 }}>{a.name}</div>
                  <div className="pillar-text">{a.region}</div>
                </div>
              </div>
              <ArrowUpRight size={17} style={{ color: 'var(--text-muted)' }} />
            </a>
          ))}
        </div>
      </section>

      {/* Official Rail Portals Directory */}
      <section className="section">
        <div className="section-header" style={{ marginBottom: 16 }}>
          <div>
            <h2 className="section-title" style={{ fontSize: 28, display: 'flex', alignItems: 'center', gap: 10 }}>
              <TrainFront size={24} style={{ color: 'var(--accent-warm)' }} />
              Official railway booking portals
            </h2>
            <p className="section-desc">
              Book train tickets directly without third-party convenience fees — then keep your e-ticket right inside WAYFARE Passkeys.
            </p>
          </div>
        </div>

        <div className="grid-3">
          {OFFICIAL_RAIL_PORTALS.map((r) => (
            <a
              key={r.name}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pillar-card"
              style={{ alignItems: 'center', justifyContent: 'space-between' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="airline-logo" style={{ background: r.color }}>
                  {r.code}
                </div>
                <div>
                  <div className="pillar-title" style={{ margin: 0 }}>{r.name}</div>
                  <div className="pillar-text">{r.region}</div>
                </div>
              </div>
              <ArrowUpRight size={17} style={{ color: 'var(--text-muted)' }} />
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
