import React, { useState } from 'react';
import {
  Plane,
  TrainFront,
  Plus,
  Copy,
  Maximize2,
  Trash2,
  ShieldCheck,
  Printer,
  X,
  CheckCircle2,
} from 'lucide-react';
import QRCodePass from './QRCodePass';

function PassCard({ pass, onExpand, onCopy, onDelete, compact = false }) {
  const isTrain = pass.type === 'train';
  const Icon = isTrain ? TrainFront : Plane;

  return (
    <article className={`pass-card ${pass.theme || (isTrain ? 'pass-train' : 'pass-flight')}`}>
      <div className="pass-top">
        <div className="pass-head">
          <span className="pass-type-pill">
            <Icon size={13} />
            {isTrain ? 'Rail E-Ticket Passkey' : 'Airline Boarding Pass'}
          </span>
          <span className="pass-status">
            <CheckCircle2 size={13} />
            {pass.status}
          </span>
        </div>

        <div className="pass-route">
          <div>
            <div className="pass-iata">{pass.fromCode}</div>
            <div className="pass-city">{pass.fromCity}</div>
          </div>

          <div style={{ textAlign: 'center', opacity: 0.85 }}>
            <Icon size={20} />
            <div className="font-mono" style={{ fontSize: 11, marginTop: 4 }}>{pass.number}</div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div className="pass-iata">{pass.toCode}</div>
            <div className="pass-city">{pass.toCity}</div>
          </div>
        </div>

        <div className="pass-meta-grid">
          <div>
            <div className="pass-field-label">Date</div>
            <div className="pass-field-value" style={{ fontSize: 12.2 }}>{pass.date}</div>
          </div>
          <div>
            <div className="pass-field-label">{isTrain ? 'Departs' : 'Boarding'}</div>
            <div className="pass-field-value">{pass.departure}</div>
          </div>
          <div>
            <div className="pass-field-label">{isTrain ? 'Platform' : 'Gate'}</div>
            <div className="pass-field-value" style={{ fontSize: 12.2 }}>{pass.gate}</div>
          </div>
          <div>
            <div className="pass-field-label">{isTrain ? 'Coach/Seat' : 'Seat'}</div>
            <div className="pass-field-value">{pass.seat}</div>
          </div>
        </div>
      </div>

      {/* Perforated ticket divider */}
      <div className="pass-divider">
        <div className="pass-divider-line" />
      </div>

      <div className="pass-bottom">
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="pass-field-label">Passenger · {pass.carrier}</div>
          <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: '0.02em', marginTop: 2 }}>
            {pass.passenger}
          </div>
          <div style={{ display: 'flex', gap: 14, marginTop: 8, flexWrap: 'wrap' }}>
            <div>
              <span className="pass-field-label">PNR / Ref</span>
              <div className="pass-field-value">{pass.pnr}</div>
            </div>
            <div>
              <span className="pass-field-label">Class</span>
              <div style={{ fontSize: 12.5, fontWeight: 600, marginTop: 2 }}>{pass.cabin}</div>
            </div>
          </div>

          {!compact && (
            <div className="pass-actions no-print">
              <button className="pass-btn" onClick={() => onExpand(pass)}>
                <Maximize2 size={12} /> Full Pass
              </button>
              <button className="pass-btn" onClick={() => onCopy(pass.pnr)}>
                <Copy size={12} /> Copy PNR
              </button>
              <button className="pass-btn" onClick={() => onDelete(pass.id)} title="Remove passkey">
                <Trash2 size={12} />
              </button>
            </div>
          )}
        </div>

        <div className="pass-qr-box" title={`Passkey ID: ${pass.passkeyId}`}>
          <QRCodePass value={pass.passkeyId} size={76} />
        </div>
      </div>
    </article>
  );
}

export default function PasskeyWalletView({ passkeys, onAddPasskey, onDeletePasskey, onToast }) {
  const [filter, setFilter] = useState('all');
  const [showAdd, setShowAdd] = useState(false);
  const [expandedPass, setExpandedPass] = useState(null);

  const [form, setForm] = useState({
    type: 'flight',
    carrier: '',
    number: '',
    pnr: '',
    passenger: 'AARAV SHARMA',
    fromCode: '',
    fromCity: '',
    toCode: '',
    toCity: '',
    date: '',
    departure: '',
    gate: 'TBA',
    seat: '',
    cabin: 'Economy',
  });

  const visiblePasses = passkeys.filter((p) => filter === 'all' || p.type === filter);

  const handleCopy = (pnr) => {
    navigator.clipboard?.writeText(pnr).catch(() => {});
    onToast(`Copied PNR ${pnr} to clipboard`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = `pk-${Date.now()}`;
    const pnrClean = (form.pnr || 'WFR' + Math.floor(100 + Math.random() * 899)).toUpperCase();
    const newPass = {
      id,
      type: form.type,
      theme: form.type === 'train' ? 'pass-train' : 'pass-flight',
      carrier: form.carrier || (form.type === 'train' ? 'Indian Railways' : 'Direct Airline'),
      carrierCode: form.type === 'train' ? 'IR' : 'WF',
      number: form.number || (form.type === 'train' ? '12951' : 'AI 102'),
      pnr: pnrClean,
      passenger: (form.passenger || 'TRAVELER').toUpperCase(),
      fromCode: (form.fromCode || 'DEL').toUpperCase().slice(0, 4),
      fromCity: form.fromCity || 'Origin City',
      toCode: (form.toCode || 'BOM').toUpperCase().slice(0, 4),
      toCity: form.toCity || 'Destination City',
      date: form.date || 'Upcoming',
      departure: form.departure || '09:30',
      arrival: '—',
      gate: form.gate || 'TBA',
      seat: form.seat || 'Auto',
      cabin: form.cabin || (form.type === 'train' ? '3A / Chair Car' : 'Economy'),
      status: form.type === 'train' ? 'CNF · E-Ticket Ready' : 'Confirmed · Passkey Active',
      passkeyId: `PK-${form.type.toUpperCase()}-${pnrClean}-${Date.now().toString().slice(-4)}`,
      terminalNote:
        form.type === 'train'
          ? 'Keep original government photo ID ready with your digital passkey.'
          : 'Present QR passkey along with passport or government ID at boarding gate.',
    };
    onAddPasskey(newPass);
    setShowAdd(false);
    setForm({
      type: 'flight',
      carrier: '',
      number: '',
      pnr: '',
      passenger: 'AARAV SHARMA',
      fromCode: '',
      fromCity: '',
      toCode: '',
      toCity: '',
      date: '',
      departure: '',
      gate: 'TBA',
      seat: '',
      cabin: 'Economy',
    });
  };

  return (
    <main className="container" style={{ paddingTop: 28 }}>
      <div className="section-header">
        <div>
          <h1 className="section-title">Digital Passkey Wallet</h1>
          <p className="section-desc">
            Keep all your online airline boarding passes and train e-tickets securely on one screen — stored locally in your browser.
          </p>
        </div>

        <button className="btn btn-primary" onClick={() => setShowAdd(true)}>
          <Plus size={16} />
          Add Flight or Train Ticket
        </button>
      </div>

      <div className="note-banner">
        <ShieldCheck size={16} style={{ color: 'var(--status-ok)', flexShrink: 0 }} />
        <span>
          <strong>Privacy-first local wallet:</strong> Sample boarding passes & rail tickets below are saved only on your device (`localStorage`). Tap <strong>Full Pass</strong> to view or print a clean gate-ready ticket.
        </span>
      </div>

      {/* Filter Pills */}
      <div className="chip-group" style={{ marginBottom: 24 }}>
        <button className={`chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
          All Passkeys ({passkeys.length})
        </button>
        <button className={`chip ${filter === 'flight' ? 'active' : ''}`} onClick={() => setFilter('flight')}>
          <Plane size={13} /> Airline Tickets ({passkeys.filter((p) => p.type === 'flight').length})
        </button>
        <button className={`chip ${filter === 'train' ? 'active' : ''}`} onClick={() => setFilter('train')}>
          <TrainFront size={13} /> Train Tickets ({passkeys.filter((p) => p.type === 'train').length})
        </button>
      </div>

      {visiblePasses.length === 0 ? (
        <div className="empty-state">
          <h3 className="font-display" style={{ fontSize: 22, margin: '0 0 8px' }}>
            No passkeys in this category
          </h3>
          <p style={{ color: 'var(--text-secondary)', margin: '0 0 18px' }}>
            Add an upcoming flight boarding pass or train e-ticket to keep it ready for departure day.
          </p>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAdd(true)}>
            <Plus size={14} /> Add your first ticket
          </button>
        </div>
      ) : (
        <div className="passes-grid">
          {visiblePasses.map((pass) => (
            <PassCard
              key={pass.id}
              pass={pass}
              onExpand={setExpandedPass}
              onCopy={handleCopy}
              onDelete={onDeletePasskey}
            />
          ))}
        </div>
      )}

      {/* Fullscreen Passkey Modal */}
      {expandedPass && (
        <div className="modal-backdrop" onClick={() => setExpandedPass(null)}>
          <div className="modal" style={{ maxWidth: 460 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header no-print">
              <div>
                <h2 className="font-display" style={{ fontSize: 22, margin: 0 }}>
                  Ready to scan
                </h2>
                <p style={{ margin: '2px 0 0', fontSize: 12.5, color: 'var(--text-muted)' }}>
                  Passkey ID: <span className="font-mono">{expandedPass.passkeyId}</span>
                </p>
              </div>
              <button className="modal-close" onClick={() => setExpandedPass(null)} aria-label="Close">
                <X size={16} />
              </button>
            </div>

            <PassCard
              pass={expandedPass}
              compact
              onExpand={() => {}}
              onCopy={handleCopy}
              onDelete={() => {}}
            />

            <p style={{ fontSize: 12.8, color: 'var(--text-secondary)', margin: '14px 0 18px', lineHeight: 1.5 }}>
              {expandedPass.terminalNote}
            </p>

            <div className="no-print" style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => handleCopy(expandedPass.pnr)}>
                <Copy size={14} /> Copy PNR
              </button>
              <button className="btn btn-primary btn-sm" onClick={() => window.print()}>
                <Printer size={14} /> Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Ticket Modal */}
      {showAdd && (
        <div className="modal-backdrop" onClick={() => setShowAdd(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2 className="font-display" style={{ fontSize: 24, margin: 0 }}>
                  Add Ticket Passkey
                </h2>
                <p style={{ margin: '2px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
                  Create an instant digital boarding pass or train e-ticket in your wallet.
                </p>
              </div>
              <button className="modal-close" onClick={() => setShowAdd(false)} aria-label="Close">
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="chip-group" style={{ marginBottom: 16 }}>
                <button
                  type="button"
                  className={`chip ${form.type === 'flight' ? 'active' : ''}`}
                  onClick={() => setForm({ ...form, type: 'flight' })}
                >
                  <Plane size={13} /> Airline Ticket
                </button>
                <button
                  type="button"
                  className={`chip ${form.type === 'train' ? 'active' : ''}`}
                  onClick={() => setForm({ ...form, type: 'train' })}
                >
                  <TrainFront size={13} /> Train Ticket
                </button>
              </div>

              <div className="form-grid">
                <div className="form-field">
                  <label className="form-label">{form.type === 'train' ? 'Train Name' : 'Airline'}</label>
                  <input
                    className="form-input"
                    placeholder={form.type === 'train' ? 'Rajdhani Express' : 'IndiGo / Air India'}
                    value={form.carrier}
                    onChange={(e) => setForm({ ...form, carrier: e.target.value })}
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">{form.type === 'train' ? 'Train No.' : 'Flight No.'}</label>
                  <input
                    className="form-input"
                    placeholder={form.type === 'train' ? '12951' : '6E 2048'}
                    value={form.number}
                    onChange={(e) => setForm({ ...form, number: e.target.value })}
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">From Code</label>
                  <input
                    className="form-input"
                    placeholder={form.type === 'train' ? 'NDLS' : 'DEL'}
                    maxLength={4}
                    value={form.fromCode}
                    onChange={(e) => setForm({ ...form, fromCode: e.target.value })}
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">From City</label>
                  <input
                    className="form-input"
                    placeholder="New Delhi"
                    value={form.fromCity}
                    onChange={(e) => setForm({ ...form, fromCity: e.target.value })}
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">To Code</label>
                  <input
                    className="form-input"
                    placeholder={form.type === 'train' ? 'MMCT' : 'UDR'}
                    maxLength={4}
                    value={form.toCode}
                    onChange={(e) => setForm({ ...form, toCode: e.target.value })}
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">To City</label>
                  <input
                    className="form-input"
                    placeholder="Udaipur"
                    value={form.toCity}
                    onChange={(e) => setForm({ ...form, toCity: e.target.value })}
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Travel Date</label>
                  <input
                    className="form-input"
                    placeholder="e.g. 15 Jan 2027"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Departure Time</label>
                  <input
                    className="form-input"
                    placeholder="e.g. 09:40"
                    value={form.departure}
                    onChange={(e) => setForm({ ...form, departure: e.target.value })}
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">PNR / Booking Ref</label>
                  <input
                    className="form-input"
                    placeholder="e.g. WFR92K"
                    value={form.pnr}
                    onChange={(e) => setForm({ ...form, pnr: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">{form.type === 'train' ? 'Coach / Seat' : 'Seat'}</label>
                  <input
                    className="form-input"
                    placeholder={form.type === 'train' ? 'B2 · 42' : '14F'}
                    value={form.seat}
                    onChange={(e) => setForm({ ...form, seat: e.target.value })}
                  />
                </div>
                <div className="form-field full">
                  <label className="form-label">Passenger Name</label>
                  <input
                    className="form-input"
                    placeholder="Full name as on ID"
                    value={form.passenger}
                    onChange={(e) => setForm({ ...form, passenger: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 22 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowAdd(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Passkey to Wallet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
