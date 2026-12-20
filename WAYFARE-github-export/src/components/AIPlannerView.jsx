import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, ArrowUpRight, RotateCcw, Star, Compass } from 'lucide-react';
import { QUICK_PROMPTS, generateAIReply } from '../utils/aiPlanner';
import { formatMoney } from '../data/destinations';

function renderFormattedText(text) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g).map((seg, j) => {
      if (seg.startsWith('**') && seg.endsWith('**')) {
        return <strong key={j}>{seg.slice(2, -2)}</strong>;
      }
      return seg;
    });
    return (
      <div key={i} style={{ minHeight: line.trim() === '' ? 8 : undefined }}>
        {parts}
      </div>
    );
  });
}

export default function AIPlannerView({
  currency,
  messages,
  onMessagesChange,
  onSelectDestination,
  pendingPrompt,
  onClearPendingPrompt,
}) {
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef(null);

  const sendMessage = (text, contextDestId = null) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    onMessagesChange((prev) => [...prev, userMsg]);
    setInput('');
    setThinking(true);

    setTimeout(() => {
      const reply = generateAIReply(trimmed, currency, contextDestId);
      const aiMsg = {
        id: `a-${Date.now()}`,
        role: 'ai',
        text: reply.text,
        destinations: reply.destinations,
        suggestions: reply.suggestions,
      };
      onMessagesChange((prev) => [...prev, aiMsg]);
      setThinking(false);
    }, 360);
  };

  useEffect(() => {
    if (pendingPrompt?.text) {
      sendMessage(pendingPrompt.text, pendingPrompt.destId || null);
      onClearPendingPrompt();
    }
  }, [pendingPrompt]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  const resetChat = () => {
    onMessagesChange([
      {
        id: 'welcome',
        role: 'ai',
        text: 'Welcome to **WAYFARE AI**. Tell me your preferred **season**, **budget**, or **travel mood** — I can recommend places, explain the weather, suggest nearby spots, compare budget hotels, and outline a relaxed itinerary.',
        destinations: [],
        suggestions: [
          'Recommend budget-friendly winter trips',
          'Best autumn culture & food destination',
          '3-day itinerary for Udaipur',
        ],
      },
    ]);
  };

  return (
    <main className="container" style={{ paddingTop: 28 }}>
      <div className="section-header" style={{ marginBottom: 22 }}>
        <div>
          <h1 className="section-title">Plan effortlessly with AI</h1>
          <p className="section-desc">
            Ask naturally like you would a knowledgeable friend — get instant destination picks, weather briefs, hotels, and custom itineraries.
          </p>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={resetChat}>
          <RotateCcw size={14} />
          New chat
        </button>
      </div>

      <div className="ai-layout">
        {/* Sidebar Quick Prompts */}
        <aside className="ai-sidebar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <span
              style={{
                width: 30,
                height: 30,
                borderRadius: 9,
                background: 'var(--accent-primary-soft)',
                color: 'var(--accent-primary)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Compass size={16} />
            </span>
            <h2 style={{ fontSize: 14.5, fontWeight: 700, margin: 0 }}>Try asking</h2>
          </div>

          {QUICK_PROMPTS.map((p) => (
            <button
              key={p.label}
              className="prompt-btn"
              onClick={() => sendMessage(p.query)}
            >
              <Sparkles size={13} style={{ color: 'var(--accent-primary)', marginTop: 3, flexShrink: 0 }} />
              <span>{p.label}</span>
            </button>
          ))}

          <div
            style={{
              marginTop: 18,
              paddingTop: 14,
              borderTop: '1px solid var(--border-subtle)',
              fontSize: 12,
              color: 'var(--text-muted)',
              lineHeight: 1.5,
            }}
          >
            Built-in smart travel planner running locally on curated destination, weather, hotel, and flight datasets — connect a live LLM API key anytime in production.
          </div>
        </aside>

        {/* Main Chat Surface */}
        <section className="ai-chat-card" aria-label="AI travel chat">
          <div className="ai-chat-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 11,
                  background: 'var(--accent-primary)',
                  color: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Sparkles size={17} />
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14.5 }}>WAYFARE Travel Companion</div>
                <div style={{ fontSize: 12, color: 'var(--status-ok)', fontWeight: 600 }}>
                  ● Ready · Instant seasonal & budget advice
                </div>
              </div>
            </div>
          </div>

          <div className="ai-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`msg ${msg.role === 'user' ? 'msg-user' : 'msg-ai'}`}>
                <div className="msg-bubble">{renderFormattedText(msg.text)}</div>

                {msg.destinations && msg.destinations.length > 0 && (
                  <div className="ai-rec-strip">
                    {msg.destinations.map((dest) => (
                      <button
                        key={dest.id}
                        className="ai-mini-card"
                        onClick={() => onSelectDestination(dest.id, 'overview')}
                      >
                        <img src={dest.image} alt={dest.name} />
                        <div className="ai-mini-card-body">
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                            <strong style={{ fontSize: 14 }}>{dest.name}</strong>
                            <span style={{ fontSize: 12, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                              <Star size={11} fill="#b99b69" stroke="#b99b69" />
                              {dest.rating}
                            </span>
                          </div>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                            {dest.weather.tempC}°C · {formatMoney(dest.dailyBudgetINR, currency)}/day
                          </div>
                          <div style={{ fontSize: 12, color: 'var(--accent-primary)', fontWeight: 600, marginTop: 6, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                            View spots & hotels <ArrowUpRight size={13} />
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="chip-group" style={{ marginTop: 2 }}>
                    {msg.suggestions.map((s) => (
                      <button
                        key={s}
                        className="chip"
                        style={{ padding: '6px 12px', fontSize: 12.5 }}
                        onClick={() => sendMessage(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {thinking && (
              <div className="msg msg-ai">
                <div className="msg-bubble" style={{ color: 'var(--text-muted)' }}>
                  Finding the best seasonal match and local details...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            className="ai-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              type="text"
              className="ai-input"
              placeholder="Ask anything — e.g. 'Warm beach trip in December under ₹5,000/day'..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" aria-label="Send message">
              <Send size={15} />
              <span>Send</span>
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
