import React from 'react';
import {
  Compass,
  Bookmark,
  ArrowRight,
} from 'lucide-react';
import CurrencySelector from './CurrencySelector';

export default function Navbar({
  activeTab,
  onChangeTab,
  currency,
  onChangeCurrency,
  passkeyCount,
  tripCount,
  onOpenTrip,
}) {
  const tabs = [
    { id: 'explore', label: 'Explore' },
    { id: 'flights', label: 'Flights & Rail' },
    { id: 'passkeys', label: 'Passkeys', badge: passkeyCount },
  ];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          className="brand"
          onClick={() => onChangeTab('explore')}
          aria-label="WAYFARE home"
        >
          <span className="brand-mark">
            <Compass size={17} strokeWidth={2.2} />
          </span>
          <span className="brand-name">WAYFARE</span>
        </button>

        <nav className="nav-links" aria-label="Main navigation">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onChangeTab(tab.id)}
            >
              <span>{tab.label}</span>
              {tab.badge > 0 && <span className="nav-badge">{tab.badge}</span>}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <CurrencySelector currency={currency} onChangeCurrency={onChangeCurrency} />
          <button
            type="button"
            className="trip-nav-btn"
            onClick={onOpenTrip}
            aria-label={`Open My Trip Board (${tripCount} saved)`}
          >
            <Bookmark size={14} style={{ color: '#b99b69' }} />
            <span>My Trip</span>
            {tripCount > 0 && (
              <span className="nav-badge" style={{ background: '#19323a' }}>
                {tripCount}
              </span>
            )}
          </button>
          <button
            type="button"
            className="nav-cta-pill"
            onClick={() => onChangeTab('ai')}
          >
            <span>Plan a trip</span>
            <span className="nav-cta-circle">
              <ArrowRight size={13} strokeWidth={2.5} />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
