import React, { useState, useMemo, useEffect } from 'react';
import { Sparkles, CheckCircle2, Compass } from 'lucide-react';
import Navbar from './components/Navbar';
import ExploreView from './components/ExploreView';
import DestinationDetail from './components/DestinationDetail';
import AIPlannerView from './components/AIPlannerView';
import FlightsView from './components/FlightsView';
import PasskeyWalletView from './components/PasskeyWalletView';
import AirlineRedirectModal from './components/AirlineRedirectModal';
import MyTripDrawer from './components/MyTripDrawer';
import { DESTINATIONS, INITIAL_PASSKEYS } from './data/destinations';
import { fetchLiveRates } from './data/currencies';

const STORAGE_KEY = 'wayfarer_passkeys_v1';
const CURRENCY_STORAGE_KEY = 'wayfare_currency_v1';
const TRIP_STORAGE_KEY = 'wayfare_trip_items_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState('explore');
  const [selectedDestId, setSelectedDestId] = useState(null);
  const [detailInitialTab, setDetailInitialTab] = useState('overview');
  const [redirectFlight, setRedirectFlight] = useState(null);
  const [tripOpen, setTripOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [, setFxVersion] = useState(0);

  const [currency, setCurrency] = useState(() => {
    try {
      return localStorage.getItem(CURRENCY_STORAGE_KEY) || 'INR';
    } catch {
      return 'INR';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // ignore storage errors
    }
  }, [currency]);

  // Attempt live FX rate refresh via Frankfurter API (silently falls back when offline)
  useEffect(() => {
    fetchLiveRates().then((date) => {
      if (date) setFxVersion((v) => v + 1);
    });
  }, []);

  const [tripItems, setTripItems] = useState(() => {
    try {
      const saved = localStorage.getItem(TRIP_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(TRIP_STORAGE_KEY, JSON.stringify(tripItems));
    } catch {
      // ignore storage errors
    }
  }, [tripItems]);

  const [filters, setFilters] = useState({
    query: '',
    season: 'all',
    vibe: 'All',
    region: 'all',
    maxBudget: 999999,
  });

  const [passkeys, setPasskeys] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_PASSKEYS;
    } catch {
      return INITIAL_PASSKEYS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(passkeys));
    } catch {
      // ignore storage errors
    }
  }, [passkeys]);

  const [aiMessages, setAiMessages] = useState([
    {
      id: 'welcome',
      role: 'ai',
      text: 'Welcome to **WAYFARE AI**. Tell me your preferred **season**, **budget**, or **travel vibe** — I’ll recommend matching places, share weather & packing tips, suggest nearby spots, compare budget hotels, and draft a calm day-by-day itinerary.',
      destinations: [],
      suggestions: [
        'Recommend budget-friendly winter trips',
        'Best autumn culture & food destination',
        '3-day itinerary for Kyoto',
      ],
    },
  ]);

  const [pendingPrompt, setPendingPrompt] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const handleToggleTripItem = (item) => {
    setTripItems((prev) => {
      const exists = prev.some((x) => x.id === item.id);
      if (exists) {
        showToast(`Removed ${item.name} from My Trip`);
        return prev.filter((x) => x.id !== item.id);
      }
      showToast(`Saved ${item.name} to My Trip`);
      return [item, ...prev];
    });
  };

  const handleRemoveTripItem = (id) => {
    setTripItems((prev) => prev.filter((x) => x.id !== id));
    showToast('Removed item from My Trip');
  };

  const handleClearTrip = () => {
    setTripItems([]);
    showToast('Cleared saved trip items');
  };

  const handleFilterChange = (patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const filteredDestinations = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return DESTINATIONS.filter((d) => {
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q) ||
        d.vibes.some((v) => v.toLowerCase().includes(q));
      const matchesSeason =
        filters.season === 'all' || d.bestSeasons.includes(filters.season);
      const matchesVibe =
        filters.vibe === 'All' || d.vibes.includes(filters.vibe);
      const matchesRegion =
        filters.region === 'all' || d.region === filters.region;
      const matchesBudget = d.dailyBudgetINR <= filters.maxBudget;
      return matchesQuery && matchesSeason && matchesVibe && matchesRegion && matchesBudget;
    });
  }, [filters]);

  const selectedDestination = DESTINATIONS.find((d) => d.id === selectedDestId) || null;

  const navigateTab = (tab) => {
    setSelectedDestId(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDestination = (destId, sectionTab = 'overview') => {
    setSelectedDestId(destId);
    setDetailInitialTab(sectionTab);
    setActiveTab('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAIWithPrompt = (destId, promptText) => {
    setSelectedDestId(null);
    setActiveTab('ai');
    setPendingPrompt({ destId, text: promptText });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddPasskey = (pass) => {
    setPasskeys((prev) => [pass, ...prev]);
    showToast(`Added ${pass.carrier} (${pass.fromCode} → ${pass.toCode}) to Passkey Wallet`);
  };

  const handleDeletePasskey = (id) => {
    setPasskeys((prev) => prev.filter((p) => p.id !== id));
    showToast('Removed ticket from Passkey Wallet');
  };

  const handleSaveFlightAsPasskey = (flight) => {
    const pnr = `WFR${Math.floor(100 + Math.random() * 899)}`;
    const newPass = {
      id: `pk-${Date.now()}`,
      type: 'flight',
      theme: 'pass-flight',
      carrier: flight.airline,
      carrierCode: flight.code,
      number: flight.flightNo,
      pnr,
      passenger: 'AARAV SHARMA',
      fromCode: flight.from,
      fromCity: flight.fromCity,
      toCode: flight.to,
      toCity: flight.destinationName || flight.to,
      date: 'Upcoming Trip',
      departure: flight.dep,
      arrival: flight.arr,
      gate: 'TBA',
      seat: '14A',
      cabin: 'Economy',
      status: 'Confirmed · Demo Passkey',
      passkeyId: `PK-${flight.code}-${pnr}`,
      terminalNote: `Official booking portal: ${flight.officialUrl}. Verify live gate before departure.`,
    };
    handleAddPasskey(newPass);
    setRedirectFlight(null);
    navigateTab('passkeys');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        activeTab={activeTab}
        onChangeTab={navigateTab}
        currency={currency}
        onChangeCurrency={setCurrency}
        passkeyCount={passkeys.length}
        tripCount={tripItems.length}
        onOpenTrip={() => setTripOpen(true)}
      />

      <div style={{ flex: 1 }}>
        {selectedDestination ? (
          <DestinationDetail
            key={selectedDestination.id + detailInitialTab}
            destination={selectedDestination}
            initialTab={detailInitialTab}
            currency={currency}
            tripItems={tripItems}
            onToggleTripItem={handleToggleTripItem}
            onBack={() => setSelectedDestId(null)}
            onOpenAI={(destId, text) => openAIWithPrompt(destId, text)}
            onBookFlight={(flight) => setRedirectFlight(flight)}
          />
        ) : activeTab === 'explore' ? (
          <ExploreView
            destinations={filteredDestinations}
            allCount={DESTINATIONS.length}
            currency={currency}
            heroImage="/images/hero-travel.jpg"
            filters={filters}
            onFilterChange={handleFilterChange}
            onSelectDestination={openDestination}
            onNavigate={navigateTab}
            onQuickAI={(prompt) => openAIWithPrompt(null, prompt)}
          />
        ) : activeTab === 'ai' ? (
          <AIPlannerView
            currency={currency}
            messages={aiMessages}
            onMessagesChange={setAiMessages}
            onSelectDestination={openDestination}
            pendingPrompt={pendingPrompt}
            onClearPendingPrompt={() => setPendingPrompt(null)}
          />
        ) : activeTab === 'flights' ? (
          <FlightsView
            currency={currency}
            onBookFlight={(flight) => setRedirectFlight(flight)}
            onSelectDestination={openDestination}
          />
        ) : (
          <PasskeyWalletView
            passkeys={passkeys}
            onAddPasskey={handleAddPasskey}
            onDeletePasskey={handleDeletePasskey}
            onToast={showToast}
          />
        )}
      </div>

      {/* Refined Dark Editorial Footer (#19323A) */}
      <footer className="footer-editorial no-print">
        <div className="container footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span
              className="brand-mark"
              style={{ width: 32, height: 32, borderRadius: 9, background: '#b99b69', color: '#19323a' }}
            >
              <Compass size={16} />
            </span>
            <div>
              <div className="brand-name" style={{ fontSize: 21, color: '#ffffff' }}>WAYFARE</div>
              <div style={{ fontSize: 12, color: 'rgba(247, 244, 237, 0.7)' }}>
                Independent travel planning · Direct airline &amp; rail booking · Offline passkey wallet
              </div>
            </div>
          </div>

          <div style={{ fontSize: 12, color: 'rgba(247, 244, 237, 0.65)', maxWidth: 460 }}>
            Live weather (Open-Meteo) &amp; FX rates (Frankfurter) load automatically when online, with graceful fallback to curated seasonal data. Hotel prices, Google Maps-style reviews, and sample passkeys are representative preview data.
          </div>
        </div>
      </footer>

      {/* Floating AI Shortcut (hidden on AI view) */}
      {activeTab !== 'ai' && (
        <button
          className="fab-ai no-print"
          onClick={() => navigateTab('ai')}
          aria-label="Open AI Travel Companion"
        >
          <Sparkles size={17} />
          <span>Ask AI</span>
        </button>
      )}

      {/* Official Airline Redirect Modal */}
      <AirlineRedirectModal
        flight={redirectFlight}
        currency={currency}
        onClose={() => setRedirectFlight(null)}
        onSaveAsPasskey={handleSaveFlightAsPasskey}
      />

      {/* Saved My Trip Slide-Over Drawer */}
      <MyTripDrawer
        open={tripOpen}
        onClose={() => setTripOpen(false)}
        tripItems={tripItems}
        passkeys={passkeys}
        currency={currency}
        onRemoveItem={handleRemoveTripItem}
        onClearAll={handleClearTrip}
        onOpenDestination={openDestination}
        onOpenPasskeys={() => navigateTab('passkeys')}
      />

      {/* Toast Feedback */}
      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} style={{ color: '#b99b69' }} />
          {toast}
        </div>
      )}
    </div>
  );
}
