import React from 'react';
import {
  X,
  BedDouble,
  MapPin,
  Ticket,
  Trash2,
  Printer,
  Compass,
  ExternalLink,
  ArrowUpRight,
} from 'lucide-react';
import { formatMoney } from '../data/currencies';

export default function MyTripDrawer({
  open,
  onClose,
  tripItems,
  passkeys,
  currency,
  onRemoveItem,
  onClearAll,
  onOpenDestination,
  onOpenPasskeys,
}) {
  if (!open) return null;

  const hotels = tripItems.filter((i) => i.kind === 'hotel');
  const spots = tripItems.filter((i) => i.kind === 'spot');
  const totalNightlyINR = hotels.reduce((sum, h) => sum + (h.priceINR || 0), 0);

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside
        className="trip-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="My saved trip board"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="trip-drawer-head">
          <div>
            <h2 className="font-display" style={{ fontSize: 28, fontWeight: 600, margin: 0, lineHeight: 1.1 }}>
              My Trip Board
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: 12.5, color: 'var(--text-muted)' }}>
              {tripItems.length} saved {tripItems.length === 1 ? 'item' : 'items'} · {passkeys.length} active passkeys
            </p>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close trip board">
            <X size={16} />
          </button>
        </div>

        <div className="trip-drawer-body">
          {tripItems.length === 0 ? (
            <div className="empty-state" style={{ padding: '42px 20px' }}>
              <Compass size={28} style={{ color: 'var(--accent-warm)', marginBottom: 10 }} />
              <h3 className="font-display" style={{ fontSize: 22, margin: '0 0 6px' }}>
                Your trip board is empty
              </h3>
              <p style={{ margin: 0, fontSize: 13.2, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                Open any destination to tap <strong>Save stay</strong> on a hotel or <strong>Save spot</strong> on a nearby attraction — everything gathers here neatly for your trip.
              </p>
            </div>
          ) : (
            <>
              {/* Saved Hotels */}
              {hotels.length > 0 && (
                <section className="trip-section">
                  <div className="trip-section-label">
                    <BedDouble size={13} /> Saved Stays ({hotels.length})
                  </div>
                  {hotels.map((item) => (
                    <div key={item.id} className="trip-item">
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: 14 }}>{item.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                          {item.destName} · {item.tier} · {formatMoney(item.priceINR, currency)}/night
                        </div>
                      </div>
                      <button
                        className="trip-item-btn"
                        onClick={() => {
                          onClose();
                          onOpenDestination(item.destId, 'hotels');
                        }}
                        title={`View ${item.destName}`}
                      >
                        <ArrowUpRight size={14} />
                      </button>
                      <button
                        className="trip-item-btn danger"
                        onClick={() => onRemoveItem(item.id)}
                        title="Remove stay"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </section>
              )}

              {/* Saved Spots */}
              {spots.length > 0 && (
                <section className="trip-section">
                  <div className="trip-section-label">
                    <MapPin size={13} /> Saved Nearby Spots ({spots.length})
                  </div>
                  {spots.map((item) => (
                    <div key={item.id} className="trip-item">
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: 14 }}>{item.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                          {item.destName} · {item.duration} · {item.entry}
                        </div>
                      </div>
                      {item.mapUrl && (
                        <a
                          href={item.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="trip-item-btn"
                          title="Open in Google Maps"
                        >
                          <ExternalLink size={13} />
                        </a>
                      )}
                      <button
                        className="trip-item-btn danger"
                        onClick={() => onRemoveItem(item.id)}
                        title="Remove spot"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </section>
              )}

              {hotels.length > 0 && (
                <div className="trip-summary-box">
                  <span style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                    Estimated nightly stays total
                  </span>
                  <strong style={{ fontSize: 17 }}>{formatMoney(totalNightlyINR, currency)}</strong>
                </div>
              )}
            </>
          )}

          {/* Linked Passkeys Quick Preview */}
          <section className="trip-section" style={{ marginTop: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div className="trip-section-label" style={{ marginBottom: 0 }}>
                <Ticket size={13} /> Wallet Passkeys ({passkeys.length})
              </div>
              <button
                style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-warm)' }}
                onClick={() => {
                  onClose();
                  onOpenPasskeys();
                }}
              >
                Open wallet →
              </button>
            </div>
            {passkeys.slice(0, 3).map((p) => (
              <div key={p.id} className="trip-item">
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 13.5 }}>
                    {p.fromCode} → {p.toCode} · <span className="font-mono" style={{ fontSize: 12 }}>{p.number}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    {p.carrier} · {p.date} · Seat {p.seat}
                  </div>
                </div>
              </div>
            ))}
          </section>
        </div>

        <div className="trip-drawer-foot no-print">
          {tripItems.length > 0 && (
            <button className="btn btn-ghost btn-sm" onClick={onClearAll}>
              Clear saved
            </button>
          )}
          <div style={{ flex: 1 }} />
          <button className="btn btn-secondary btn-sm" onClick={() => window.print()}>
            <Printer size={14} /> Print summary
          </button>
        </div>
      </aside>
    </div>
  );
}
