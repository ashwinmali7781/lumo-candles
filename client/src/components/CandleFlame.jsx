import React from 'react';
import './CandleFlame.css';

export default function CandleFlame({ size = 'medium', color = '#EDE0CC', delay = 0 }) {
  const dims = {
    small:  { body: [48, 90],  wick: [2, 10], flame: [12, 18] },
    medium: { body: [65, 120], wick: [2, 14], flame: [16, 26] },
    large:  { body: [88, 200], wick: [2, 20], flame: [22, 38] },
  }[size] || { body: [65, 120], wick: [2, 14], flame: [16, 26] };

  const [bw, bh] = dims.body;
  const [, wh] = dims.wick;
  const [fw, fh] = dims.flame;

  return (
    <div className="candle-wrap">
      <div className="flame-outer" style={{ width: fw, height: fh, animationDelay: `${delay}s` }} />
      <div className="flame-inner" style={{ width: fw * 0.5, height: fh * 0.6, animationDelay: `${delay + 0.2}s` }} />
      <div className="candle-wick" style={{ width: 2, height: wh }} />
      <div className="candle-body" style={{ width: bw, height: bh, background: `linear-gradient(90deg, ${shadeColor(color, -15)}, ${color}, ${shadeColor(color, -25)})` }} />
    </div>
  );
}

function shadeColor(hex, pct) {
  const num = parseInt(hex.replace('#',''), 16);
  const amt = Math.round(2.55 * pct);
  const R = Math.min(255, Math.max(0, (num >> 16) + amt));
  const G = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amt));
  const B = Math.min(255, Math.max(0, (num & 0x0000FF) + amt));
  return `rgb(${R},${G},${B})`;
}
