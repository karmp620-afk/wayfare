import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  Star,
  MapPin,
  Clock,
  ExternalLink,
  BedDouble,
  Plane,
  Sparkles,
  CheckCircle2,
  Luggage,
  Globe,
  Info,
  Thermometer,
  Droplets,
  Wind,
  CloudRain,
  Ticket,
  Bookmark,
  BookmarkCheck,
} from 'lucide-react';
import { MONTHS, formatMoney } from '../data/destinations';
import { WeatherIcon } from './ExploreView';
import { fetchLiveWeather } from '../utils/liveWeather';

export default function DestinationDetail({
  destination,
  initialTab = 'overview',
  currency,
  tripItems = [],
  onToggleTripItem,
  onBack,
  onOpenAI,
  onBookFlight,
}) {
  const [tab, setTab] = useState(initialTab);
  const [liveWeather, setLiveWeather] = useState(null);

  useEffect(() => {
    let active = true;
    setLiveWeather(null);
    fetchLiveWeather(destination.lat, destination.lon).then((res) => {
      if (active && res) setLiveWeather(res);
    });
    return () => {
      active = false;
    };
  }, [destination.id, destination.lat, destination.lon]);

  const weather = liveWeather
    ? {
        ...destination.weather,
        ...liveWeather,
        forecast: liveWeather.forecast || destination.weather.forecast,
      }
    : destination.weather;

  const isSaved = (itemId) => tripItems.some((i) => i.id === itemId);

  // Hotels budget filter
  const maxHotelPrice = useMemo(
    () => Math.max(...destination.hotels.map((h) => h.priceINR), 30000),
    [destination]
  );
  const [budgetMax, setBudgetMax] = useState(maxHotelPrice);
  const [tierFilter, setTierFilter] = useState('All');

  // Reviews filter
  const [reviewFilter, setReviewFilter] = useState('All');

  const filteredHotels = destination.hotels.filter((h) => {
    const fitsBudget = h.priceINR <= budgetMax;
    const fitsTier = tierFilter === 'All' || h.tier === tierFilter;
    return fitsBudget && fitsTier;
  });

  const filteredReviews = destination.reviews.filter(
    (r) => reviewFilter === 'All' || r.type === reviewFilter
  );

  const tabs = [
    { id: 'overview', label: 'Overview & Weather', icon: Thermometer },
    { id: 'spots', label: `Nearby Spots (${destination.nearbySpots.length})`, icon: MapPin },
    { id: 'hotels', label: 'Hotels by Budget', icon: BedDouble },
    { id: 'reviews', label: 'Google Reviews', icon: Star },
    { id: 'flights', label: 'Book Flights', icon: Plane },
  ];

  const tierClass = (tier) => {
    if (tier === 'Budget') return 'tier-budget';
    if (tier === 'Mid-range') return 'tier-mid';
    return 'tier-luxury';
  };

  return (
    <main className="container">
      <button className="detail-back" onClick={onBack}>
        <ArrowLeft size={15} />
        Back to all destinations
      </button>

      {/* Hero Header */}
      <section className="detail-hero">
        <img src={destination.image} alt={`${destination.name}, ${destination.country}`} />
        <div className="detail-hero-scrim" />
        <div className="detail-hero-content">
          <div>
            <span className="pill-glass" style={{ marginBottom: 10 }}>
              {weather.isLive && <span className="live-dot" title="Live Open-Meteo weather" />}
              <WeatherIcon type={weather.icon} size={13} />
              {weather.tempC}°C · {weather.condition}
            </span>
            <h1 className="detail-title">{destination.name}</h1>
            <div className="detail-meta">
              <span>
                <MapPin size={14} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                {destination.country} ({destination.region})
              </span>
              <span>
                <Star size={14} fill="#e4d1ad" stroke="#e4d1ad" style={{ verticalAlign: '-2px', marginRight: 4 }} />
                {destination.rating} ({destination.reviewCount.toLocaleString()} reviews)
              </span>
              <span>
                <Clock size={14} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                Ideal: {destination.idealDays}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a
              href={destination.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <MapPin size={14} />
              Open in Google Maps
              <ExternalLink size={12} />
            </a>
            <button
              className="btn btn-warm btn-sm"
              onClick={() => onOpenAI(destination.id, `Give me a complete 3-day itinerary for ${destination.name} with weather, budget tips, and nearby spots`)}
            >
              <Sparkles size={14} />
              Ask AI about {destination.name}
            </button>
          </div>
        </div>
      </section>

      {/* Clean Section Tabs */}
      <div className="detail-tabs" role="tablist" aria-label="Destination sections">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              className={`detail-tab ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              <Icon size={15} />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB: OVERVIEW & WEATHER */}
      {tab === 'overview' && (
        <div className="grid-overview">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card">
              <h2 className="font-display" style={{ fontSize: 24, margin: '0 0 10px' }}>
                About {destination.name}
              </h2>
              <p style={{ margin: '0 0 18px', color: 'var(--text-secondary)', lineHeight: 1.68 }}>
                {destination.description}
              </p>

              <div className="info-list">
                <div className="info-row">
                  <span style={{ color: 'var(--text-secondary)' }}>Nearest Airport</span>
                  <strong>{destination.airportCode} · {destination.airportName}</strong>
                </div>
                <div className="info-row">
                  <span style={{ color: 'var(--text-secondary)' }}>Average Daily Budget</span>
                  <strong>{formatMoney(destination.dailyBudgetINR, currency)} / person</strong>
                </div>
                <div className="info-row">
                  <span style={{ color: 'var(--text-secondary)' }}>Local Currency</span>
                  <strong>{destination.currencyLocal}</strong>
                </div>
                <div className="info-row">
                  <span style={{ color: 'var(--text-secondary)' }}>Time Zone</span>
                  <strong>{destination.timezone}</strong>
                </div>
                <div className="info-row">
                  <span style={{ color: 'var(--text-secondary)' }}>Language</span>
                  <strong>{destination.language}</strong>
                </div>
              </div>
            </div>

            {/* Best Months Calendar */}
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <h3 className="font-display" style={{ fontSize: 20, margin: 0 }}>
                  Best time to visit
                </h3>
                <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--text-secondary)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--accent-primary)' }} />
                    Peak Ideal
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--accent-primary-soft)' }} />
                    Good
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--bg-soft)' }} />
                    Off-peak
                  </span>
                </div>
              </div>

              <div className="months-strip">
                {MONTHS.map((m, i) => {
                  const score = destination.monthRatings[i];
                  return (
                    <div
                      key={m}
                      className={`month-pill ${score === 2 ? 'best' : score === 1 ? 'good' : ''}`}
                    >
                      {m}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Packing Tips */}
            <div className="card">
              <h3 className="font-display" style={{ fontSize: 20, margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Luggage size={18} style={{ color: 'var(--accent-primary)' }} />
                Smart packing essentials
              </h3>
              <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {destination.packingTips.map((tip) => (
                  <li key={tip} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={16} style={{ color: 'var(--accent-primary)', marginTop: 2, flexShrink: 0 }} />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Live-style Weather */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center' }}>
                  {weather.isLive ? (
                    <>
                      <span className="live-dot" /> Live Weather (Open-Meteo)
                    </>
                  ) : (
                    'Seasonal Weather Snapshot'
                  )}
                </span>
                <span className="tag" style={{ background: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}>
                  {destination.bestSeasons.map((s) => s[0].toUpperCase() + s.slice(1)).join(' · ')}
                </span>
              </div>

              <div className="weather-current">
                <div>
                  <div className="weather-temp">{weather.tempC}°C</div>
                  <div style={{ fontWeight: 600, fontSize: 15, marginTop: 4 }}>
                    {weather.condition}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                    Feels like {weather.feelsLike}°C
                  </div>
                </div>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 18,
                    background: 'var(--bg-soft)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <WeatherIcon type={weather.icon} size={34} />
                </div>
              </div>

              <div className="weather-stats">
                <div className="weather-stat">
                  <div className="weather-stat-label">
                    <Droplets size={11} style={{ verticalAlign: '-1px', marginRight: 3 }} />
                    Humidity
                  </div>
                  <div className="weather-stat-value">{weather.humidity}</div>
                </div>
                <div className="weather-stat">
                  <div className="weather-stat-label">
                    <Wind size={11} style={{ verticalAlign: '-1px', marginRight: 3 }} />
                    Wind
                  </div>
                  <div className="weather-stat-value">{weather.wind}</div>
                </div>
                <div className="weather-stat">
                  <div className="weather-stat-label">
                    <CloudRain size={11} style={{ verticalAlign: '-1px', marginRight: 3 }} />
                    Rain
                  </div>
                  <div className="weather-stat-value">{weather.rainChance}</div>
                </div>
              </div>

              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>
                {weather.isLive ? '5-DAY LIVE FORECAST' : '5-DAY OUTLOOK (TYPICAL SEASON)'}
              </div>
              <div className="forecast-row">
                {weather.forecast.map((d) => (
                  <div key={d.day} className="forecast-day">
                    <div className="forecast-day-name">{d.day}</div>
                    <div style={{ margin: '6px 0', display: 'flex', justifyContent: 'center' }}>
                      <WeatherIcon type={d.icon} size={18} />
                    </div>
                    <div className="forecast-day-temp">{d.high}°</div>
                    <div className="forecast-day-low">{d.low}°</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Shortcut Card */}
            <div className="card" style={{ background: 'var(--bg-soft)' }}>
              <h3 className="font-display" style={{ fontSize: 19, margin: '0 0 6px' }}>
                Ready to plan {destination.name}?
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: '0 0 14px' }}>
                Jump directly to nearby attractions, budget-filtered stays, or official airline ticket websites.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button className="btn btn-primary btn-sm" onClick={() => setTab('hotels')}>
                  <BedDouble size={14} /> Browse Hotels by Budget
                </button>
                <button className="btn btn-secondary btn-sm" onClick={() => setTab('flights')}>
                  <Plane size={14} /> View Flights & Official Links
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB: NEARBY SPOTS */}
      {tab === 'spots' && (
        <section>
          <div className="note-banner">
            <Info size={16} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
            <span>
              Curated spots near <strong>{destination.name}</strong> with distance, time needed, entry costs, and one-tap navigation in Google Maps.
            </span>
          </div>

          <div className="grid-2">
            {destination.nearbySpots.map((spot) => (
              <article key={spot.name} className="spot-card">
                <div className="spot-top">
                  <div>
                    <span className="tag" style={{ marginBottom: 6, display: 'inline-block' }}>
                      {spot.category}
                    </span>
                    <h3 className="spot-title">{spot.name}</h3>
                  </div>
                  <span className="dest-rating">
                    <Star size={13} fill="#b99b69" stroke="#b99b69" />
                    {spot.rating}
                  </span>
                </div>

                <p style={{ margin: 0, fontSize: 13.8, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  {spot.summary}
                </p>

                <div className="spot-meta">
                  <span><MapPin size={13} /> {spot.distance}</span>
                  <span><Clock size={13} /> {spot.duration}</span>
                  <span><Ticket size={13} /> {spot.entry}</span>
                </div>

                <div style={{ display: 'flex', gap: 8, marginTop: 4, flexWrap: 'wrap' }}>
                  <a
                    href={spot.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <Globe size={13} />
                    Directions on Google Maps
                    <ExternalLink size={12} />
                  </a>
                  {(() => {
                    const spotId = `spot-${destination.id}-${spot.name}`;
                    const saved = isSaved(spotId);
                    return (
                      <button
                        className={`btn btn-sm ${saved ? 'btn-warm' : 'btn-ghost'}`}
                        onClick={() =>
                          onToggleTripItem({
                            id: spotId,
                            kind: 'spot',
                            name: spot.name,
                            destId: destination.id,
                            destName: destination.name,
                            duration: spot.duration,
                            entry: spot.entry,
                            mapUrl: spot.mapUrl,
                          })
                        }
                      >
                        {saved ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                        {saved ? 'Saved to trip' : 'Save spot'}
                      </button>
                    );
                  })()}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* TAB: HOTELS BY BUDGET */}
      {tab === 'hotels' && (
        <section>
          <div className="budget-control-bar">
            <div className="slider-wrap">
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                  Max price per night
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--accent-primary)' }}>
                  {formatMoney(budgetMax, currency)}
                </div>
              </div>
              <input
                type="range"
                className="range-slider"
                min={2000}
                max={maxHotelPrice}
                step={500}
                value={budgetMax}
                onChange={(e) => setBudgetMax(Number(e.target.value))}
                aria-label="Maximum nightly hotel budget"
              />
            </div>

            <div className="chip-group">
              {['All', 'Budget', 'Mid-range', 'Luxury'].map((t) => (
                <button
                  key={t}
                  className={`chip ${tierFilter === t ? 'active' : ''}`}
                  onClick={() => setTierFilter(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {filteredHotels.length === 0 ? (
            <div className="empty-state">
              <h3 className="font-display" style={{ fontSize: 21, margin: '0 0 8px' }}>
                No stays under {formatMoney(budgetMax, currency)}/night
              </h3>
              <p style={{ color: 'var(--text-secondary)', margin: '0 0 16px' }}>
                Slide your nightly budget slightly higher to see all matching hotels.
              </p>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setBudgetMax(maxHotelPrice);
                  setTierFilter('All');
                }}
              >
                Show all stays
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {filteredHotels.map((hotel) => (
                <article key={hotel.id} className="hotel-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className={`hotel-tier ${tierClass(hotel.tier)}`}>{hotel.tier}</span>
                    <span className="dest-rating">
                      <Star size={13} fill="#b99b69" stroke="#b99b69" />
                      {hotel.rating}
                      <span style={{ fontWeight: 500, color: 'var(--text-muted)', fontSize: 12 }}>
                        ({hotel.reviews})
                      </span>
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display" style={{ fontSize: 20, margin: '0 0 3px' }}>
                      {hotel.name}
                    </h3>
                    <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                      <MapPin size={12} style={{ verticalAlign: '-1px', marginRight: 3 }} />
                      {hotel.location}
                    </div>
                  </div>

                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    “{hotel.highlight}”
                  </p>

                  <div className="amenity-row">
                    {hotel.amenities.map((a) => (
                      <span key={a} className="tag">{a}</span>
                    ))}
                  </div>

                  <div style={{ marginTop: 'auto', paddingTop: 12, borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span className="price-label">Per night (est.)</span>
                      <span className="price-value">{formatMoney(hotel.priceINR, currency)}</span>
                    </div>
                    {(() => {
                      const hotelItemId = `hotel-${hotel.id}`;
                      const saved = isSaved(hotelItemId);
                      return (
                        <button
                          className={`btn btn-sm ${saved ? 'btn-warm' : 'btn-primary'}`}
                          onClick={() =>
                            onToggleTripItem({
                              id: hotelItemId,
                              kind: 'hotel',
                              name: hotel.name,
                              destId: destination.id,
                              destName: destination.name,
                              tier: hotel.tier,
                              priceINR: hotel.priceINR,
                            })
                          }
                        >
                          {saved ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                          {saved ? 'Saved' : 'Save stay'}
                        </button>
                      );
                    })()}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB: GOOGLE MAPS REVIEWS */}
      {tab === 'reviews' && (
        <section>
          <div className="note-banner">
            <span className="g-dot" />
            <span>
              Representative traveler review snapshots modeled after <strong>Google Maps</strong> ratings. Open the live Google Maps link for real-time public reviews.
            </span>
          </div>

          <div className="card" style={{ marginBottom: 20 }}>
            <div className="rating-overview">
              <div>
                <div className="google-badge" style={{ marginBottom: 8 }}>
                  <span className="g-dot" /> Google Maps Style
                </div>
                <div className="rating-big">{destination.rating}</div>
                <div style={{ display: 'flex', gap: 2, margin: '6px 0' }}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={15} fill="#b99b69" stroke="#b99b69" />
                  ))}
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                  Based on {destination.reviewCount.toLocaleString()} reviews
                </div>
              </div>

              <div>
                {[5, 4, 3, 2, 1].map((stars, idx) => (
                  <div key={stars} className="hist-row">
                    <span style={{ fontWeight: 600 }}>{stars}★</span>
                    <div className="hist-track">
                      <div className="hist-fill" style={{ width: `${destination.ratingBreakdown[idx]}%` }} />
                    </div>
                    <span style={{ color: 'var(--text-muted)', textAlign: 'right' }}>
                      {destination.ratingBreakdown[idx]}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div className="chip-group">
                {['All', 'Solo', 'Couples', 'Family', 'Budget', 'Food'].map((cat) => (
                  <button
                    key={cat}
                    className={`chip ${reviewFilter === cat ? 'active' : ''}`}
                    onClick={() => setReviewFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <a
                href={destination.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <span className="g-dot" />
                Read live reviews on Google Maps
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          <div className="grid-3">
            {filteredReviews.length === 0 ? (
              <div className="card" style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-secondary)' }}>
                No sample reviews under “{reviewFilter}” yet — try “All”.
              </div>
            ) : (
              filteredReviews.map((r, i) => (
                <article key={i} className="review-card">
                  <div className="review-head">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div
                        className="reviewer-avatar"
                        style={{
                          background: i % 3 === 0 ? 'var(--accent-primary)' : i % 3 === 1 ? 'var(--accent-warm)' : 'var(--accent-sky)',
                        }}
                      >
                        {r.author[0]}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 14 }}>{r.author}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                          {r.type} · {r.date}
                        </div>
                      </div>
                    </div>
                    <span className="dest-rating">
                      <Star size={13} fill="#b99b69" stroke="#b99b69" />
                      {r.rating}.0
                    </span>
                  </div>
                  <p style={{ margin: '0 0 10px', fontSize: 13.8, color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    {r.text}
                  </p>
                  <span className="tag">
                    <MapPin size={10} style={{ verticalAlign: '-1px', marginRight: 3 }} />
                    {r.place}
                  </span>
                </article>
              ))
            )}
          </div>
        </section>
      )}

      {/* TAB: FLIGHTS & OFFICIAL REDIRECT */}
      {tab === 'flights' && (
        <section>
          <div className="note-banner">
            <Plane size={16} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
            <span>
              No agency markups — clicking <strong>Book on Official Site</strong> previews and redirects you straight to the airline’s official booking portal.
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {destination.flights.map((fl) => (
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
                    <div className="route-code">{fl.to} · {destination.name}</div>
                  </div>
                </div>

                <div>
                  <span className="price-label">Est. one-way fare</span>
                  <span className="price-value" style={{ fontSize: 18 }}>
                    {formatMoney(fl.priceINR, currency)}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => onBookFlight({ ...fl, destinationName: destination.name })}
                  >
                    Book on Official Site
                    <ExternalLink size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
