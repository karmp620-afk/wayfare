import React from 'react';
import { X, ExternalLink, ShieldCheck, Ticket, Plane } from 'lucide-react';
import { formatMoney } from '../data/destinations';

export default function AirlineRedirectModal({ flight, currency, onClose, onSaveAsPasskey }) {
  if (!flight) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="airline-logo" style={{ background: flight.color }}>
              {flight.code}
            </div>
            <div>
              <h2 className="font-display" style={{ fontSize: 22, margin: 0 }}>
                Redirect to {flight.airline}
              </h2>
              <p style={{ margin: '2px 0 0', fontSize: 12.5, color: 'var(--text-muted)' }}>
                Official direct airline website · Zero middleman fee
              </p>
            </div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div
          style={{
            background: 'var(--bg-soft)',
            borderRadius: 'var(--radius-md)',
            padding: 16,
            marginBottom: 16,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontWeight: 700, fontSize: 15 }}>
              {flight.from} ({flight.fromCity}) → {flight.to}
            </span>
            <span className="font-mono" style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent-primary)' }}>
              {flight.flightNo}
            </span>
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <span>{flight.dep} – {flight.arr}</span>
            <span>· {flight.duration} ({flight.stops})</span>
            <span>· {flight.baggage}</span>
          </div>
          <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--border-strong)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Estimated fare (verify live on airline site)</span>
            <strong style={{ fontSize: 18 }}>{formatMoney(flight.priceINR, currency)}</strong>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.8, color: 'var(--status-ok)', marginBottom: 18 }}>
          <ShieldCheck size={16} />
          <span>Destination URL: <strong>{flight.officialUrl}</strong></span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <a
            href={flight.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg"
            onClick={onClose}
          >
            <Plane size={16} />
            Continue to {flight.airline} Official Website
            <ExternalLink size={15} />
          </a>

          <button
            className="btn btn-secondary"
            onClick={() => onSaveAsPasskey(flight)}
          >
            <Ticket size={15} />
            Already booked? Add demo passkey to my Wallet
          </button>
        </div>
      </div>
    </div>
  );
}
