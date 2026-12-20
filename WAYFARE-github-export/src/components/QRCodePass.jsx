import React from 'react';

/**
 * Deterministic crisp SVG QR-style passkey matrix derived from passkeyId.
 * Visually authentic and unique per ticket (for boarding pass / rail ticket demo display).
 */
export default function QRCodePass({ value = 'WAYFARE-PASSKEY', size = 76 }) {
  const cells = 21;
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinder = (r, c) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= cells - 7;
    const inBottomLeft = r >= cells - 7 && c < 7;
    if (!inTopLeft && !inTopRight && !inBottomLeft) return null;
    const lr = r >= cells - 7 ? r - (cells - 7) : r;
    const lc = c >= cells - 7 ? c - (cells - 7) : c;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  const rects = [];
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const f = isFinder(r, c);
      let filled = false;
      if (f !== null) {
        filled = f;
      } else {
        const bitSeed = (hash ^ Math.imul(r + 11, 374761393) ^ Math.imul(c + 17, 668265263)) >>> 0;
        filled = bitSeed % 11 < 5;
      }
      if (filled) {
        rects.push(<rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" rx="0.16" />);
      }
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${cells} ${cells}`}
      fill="#19323a"
      role="img"
      aria-label={`Digital passkey QR code for ${value}`}
    >
      {rects}
    </svg>
  );
}
