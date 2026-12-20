import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Globe, ChevronDown, Search, Check } from 'lucide-react';
import { CURRENCIES, POPULAR_CURRENCY_CODES, getCurrency } from '../data/currencies';

export default function CurrencySelector({ currency, onChangeCurrency }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapRef = useRef(null);
  const inputRef = useRef(null);

  const active = getCurrency(currency);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  const { popular, others } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = CURRENCIES.filter(
      (c) =>
        !q ||
        c.code.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.symbol.toLowerCase().includes(q)
    );
    if (q) {
      return { popular: [], others: matches };
    }
    return {
      popular: POPULAR_CURRENCY_CODES.map((code) => CURRENCIES.find((c) => c.code === code)).filter(Boolean),
      others: CURRENCIES.filter((c) => !POPULAR_CURRENCY_CODES.includes(c.code)).sort((a, b) =>
        a.code.localeCompare(b.code)
      ),
    };
  }, [query]);

  const pick = (code) => {
    onChangeCurrency(code);
    setOpen(false);
  };

  return (
    <div className="currency-dropdown-wrap" ref={wrapRef}>
      <button
        type="button"
        className={`currency-trigger ${open ? 'open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Select currency, current ${active.code}`}
      >
        <Globe size={14} style={{ color: 'var(--accent-primary)' }} />
        <span className="currency-trigger-symbol">{active.symbol}</span>
        <span>{active.code}</span>
        <ChevronDown
          size={14}
          style={{
            color: 'var(--text-muted)',
            transform: open ? 'rotate(180deg)' : 'none',
            transition: 'transform 0.18s ease',
          }}
        />
      </button>

      {open && (
        <div className="currency-menu" role="listbox" aria-label="All world currencies">
          <div className="currency-search-box">
            <Search size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <input
              ref={inputRef}
              type="text"
              className="currency-search-input"
              placeholder={`Search ${CURRENCIES.length} currencies (USD, Euro, Yen...)`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="currency-list">
            {popular.length > 0 && (
              <>
                <div className="currency-group-label">Popular</div>
                {popular.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    role="option"
                    aria-selected={currency === c.code}
                    className={`currency-option ${currency === c.code ? 'active' : ''}`}
                    onClick={() => pick(c.code)}
                  >
                    <span className="currency-option-symbol">{c.symbol}</span>
                    <span className="currency-option-info">
                      <span className="currency-option-code">{c.code}</span>
                      <span className="currency-option-name">{c.name}</span>
                    </span>
                    {currency === c.code && <Check size={14} style={{ color: 'var(--accent-primary)' }} />}
                  </button>
                ))}
              </>
            )}

            {others.length > 0 ? (
              <>
                <div className="currency-group-label">
                  {query.trim() ? `Matches (${others.length})` : `All Currencies (${others.length})`}
                </div>
                {others.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    role="option"
                    aria-selected={currency === c.code}
                    className={`currency-option ${currency === c.code ? 'active' : ''}`}
                    onClick={() => pick(c.code)}
                  >
                    <span className="currency-option-symbol">{c.symbol}</span>
                    <span className="currency-option-info">
                      <span className="currency-option-code">{c.code}</span>
                      <span className="currency-option-name">{c.name}</span>
                    </span>
                    {currency === c.code && <Check size={14} style={{ color: 'var(--accent-primary)' }} />}
                  </button>
                ))}
              </>
            ) : (
              <div style={{ padding: '20px 14px', textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
                No currency found for “{query}”
              </div>
            )}
          </div>

          <div className="currency-menu-foot">
            {active.isLive
              ? `Live FX rates (Frankfurter) · ${CURRENCIES.length} ISO currencies`
              : `Representative sample rates · ${CURRENCIES.length} ISO currencies`}
          </div>
        </div>
      )}
    </div>
  );
}
