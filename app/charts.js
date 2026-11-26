// NusaStat charts: small SVG builders, no libraries. Each builder returns
// a standalone SVG string with axis labels and values drawn on the chart.


const INK = '#22312b';
const MUTED = '#5d6f66';
const GREEN = '#0f4c3a';
const GREEN2 = '#2e7d5b';
const AMBER = '#c96a12';
const TEAL = '#2a7f7a';
const GRID = '#e3e0d6';

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function niceMax(max) {
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const steps = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  const step = steps.find((s) => s >= n) || 10;
  return step * pow;
}

function fmtNum(v, decimals) {
  return Number(v).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

// Vertical bar chart. labels: x labels, values: numbers, unit: y-axis unit.
export function barChart({ labels, values, unit, decimals = 1, color = GREEN, height = 235 }) {
  const W = 640;
  const H = height;
  const padL = 58;
  const padR = 12;
  const padT = 30;
  const padB = 34;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const max = niceMax(Math.max(...values) * 1.08);
  const min = Math.min(0, ...values);
  const lo = min < 0 ? -niceMax(-min * 1.15) : 0;
  const span = max - lo;
  const slot = innerW / values.length;
  const barW = Math.min(44, slot * 0.62);
  const y = (v) => padT + innerH - ((v - lo) / span) * innerH;
  const y0 = y(0);
  const ticks = lo < 0 ? [lo, 0, max] : [0, max / 2, max];
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart">`;
  ticks.forEach((t) => {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" stroke="${t === 0 ? MUTED : GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="12" fill="${MUTED}">${fmtNum(t, decimals)}</text>`;
  });
  s += `<text x="${W - padR}" y="16" text-anchor="end" font-size="11" fill="${MUTED}">${esc(unit)}</text>`;
  values.forEach((v, i) => {
    const x = padL + slot * i + (slot - barW) / 2;
    const top = Math.min(y(v), y0);
    const bottom = Math.max(y(v), y0);
    s += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1, bottom - top).toFixed(1)}" rx="3" fill="${color}"/>`;
    const labelY = v >= 0 ? y(v) - 7 : y(v) + 16;
    s += `<text x="${(padL + slot * i + slot / 2).toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="${INK}">${fmtNum(v, decimals)}</text>`;
    s += `<text x="${(padL + slot * i + slot / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(labels[i])}</text>`;
  });
  s += `<line x1="${padL}" y1="${y0}" x2="${W - padR}" y2="${y0}" stroke="${MUTED}" stroke-width="1"/>`;
  return s + '</svg>';
}

// Line chart with a dot and value label on every point.
export function lineChart({ labels, values, unit, decimals = 1, color = GREEN, height = 235 }) {
  const W = 640;
  const H = height;
  const padL = 58;
  const padR = 22;
  const padT = 30;
  const padB = 34;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const lo = Math.max(0, min - span * 0.25);
  const hi = max + span * 0.25;
  const x = (i) => padL + (i / (values.length - 1)) * innerW;
  const y = (v) => padT + innerH - ((v - lo) / (hi - lo)) * innerH;
  const ticks = [lo, (lo + hi) / 2, hi];
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart">`;
  ticks.forEach((t) => {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="12" fill="${MUTED}">${fmtNum(t, decimals)}</text>`;
  });
  s += `<text x="${W - padR}" y="16" text-anchor="end" font-size="11" fill="${MUTED}">${esc(unit)}</text>`;
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  s += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach((v, i) => {
    const above = i % 2 === 0;
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4" fill="${color}" stroke="#fff" stroke-width="1.5"/>`;
    s += `<text x="${x(i).toFixed(1)}" y="${(y(v) + (above ? -10 : 18)).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="${INK}">${fmtNum(v, decimals)}</text>`;
    s += `<text x="${x(i).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(labels[i])}</text>`;
  });
  s += `<line x1="${padL}" y1="${padT + innerH}" x2="${W - padR}" y2="${padT + innerH}" stroke="${MUTED}" stroke-width="1"/>`;
  return s + '</svg>';
}

// Donut chart with a legend and a percent label on each slice.
export function donutChart({ parts, colors = [GREEN, AMBER, TEAL, '#8a6d3b'] }) {
  const W = 560;
  const H = 220;
  const cx = 110;
  const cy = 110;
  const r = 78;
  const rIn = 48;
  const total = parts.reduce((a, p) => a + p.value, 0);
  let angle = -Math.PI / 2;
  let s = `<svg class="donut" viewBox="0 0 ${W} ${H}" role="img" aria-label="Donut chart">`;
  parts.forEach((p, i) => {
    const frac = p.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + rIn * Math.cos(a1);
    const yi1 = cy + rIn * Math.sin(a1);
    const xi0 = cx + rIn * Math.cos(a0);
    const yi0 = cy + rIn * Math.sin(a0);
    s += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${rIn} ${rIn} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"/>`;
    if (frac >= 0.08) {
      const mid = (a0 + a1) / 2;
      const lx = cx + ((r + rIn) / 2) * Math.cos(mid);
      const ly = cy + ((r + rIn) / 2) * Math.sin(mid);
      s += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${fmtNum(p.value, 1)}%</text>`;
    }
  });
  s += `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">100%</text>`;
  s += `<text x="${cx}" y="${cy + 15}" text-anchor="middle" font-size="11" fill="${MUTED}">of GDP</text>`;
  parts.forEach((p, i) => {
    const ly = 34 + i * 40;
    s += `<rect x="238" y="${ly}" width="12" height="12" rx="2" fill="${colors[i % colors.length]}"/>`;
    s += `<text x="256" y="${ly + 10}" font-size="13" fill="${INK}">${esc(p.label)}</text>`;
    s += `<text x="256" y="${ly + 26}" font-size="12" font-weight="700" fill="${INK}">${fmtNum(p.value, 1)}% of GDP</text>`;
  });
  return s + '</svg>';
}

// Horizontal bars for ranked lists and comparisons.
export function hbarChart({ items, unit, decimals = 1, color = GREEN2, height = null }) {
  const W = 640;
  const rowH = 34;
  const H = height || items.length * rowH + 46;
  const padL = 210;
  const padR = 64;
  const padT = 12;
  const max = niceMax(Math.max(...items.map((d) => d.value)) * 1.05);
  const innerW = W - padL - padR;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Horizontal bar chart">`;
  items.forEach((d, i) => {
    const y = padT + i * rowH;
    const w = (d.value / max) * innerW;
    s += `<text x="${padL - 10}" y="${y + 15}" text-anchor="end" font-size="12.5" fill="${INK}">${esc(d.label)}</text>`;
    s += `<rect x="${padL}" y="${y + 4}" width="${w.toFixed(1)}" height="18" rx="3" fill="${color}"/>`;
    s += `<text x="${(padL + w + 8).toFixed(1)}" y="${y + 18}" font-size="12.5" font-weight="600" fill="${INK}">${fmtNum(d.value, decimals)}${unit ? ' ' + esc(unit) : ''}</text>`;
  });
  return s + '</svg>';
}

export { esc };
