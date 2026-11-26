// NestEgg charts: hand-rolled SVG, no library. A donut for spending by category
// and a bar chart for the six-month trend. Both are pure functions of their data.
import { money, pct } from './state.js';

export function donutChart(slices, size = 200) {
  const total = slices.reduce((sum, s) => sum + s.spent, 0);
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 14;
  const stroke = 30;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const rings = slices
    .filter((s) => s.spent > 0)
    .map((s) => {
      const frac = total > 0 ? s.spent / total : 0;
      const dash = frac * circumference;
      const ring =
        `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="${s.color}" ` +
        `stroke-width="${stroke}" stroke-dasharray="${dash.toFixed(2)} ${(circumference - dash).toFixed(2)}" ` +
        `stroke-dashoffset="${(-offset).toFixed(2)}" />`;
      offset += dash;
      return ring;
    })
    .join('');
  return `
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category, ${money(total)} in all">
  <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="#e7ede8" stroke-width="${stroke}" />
  ${rings}
  <text x="${cx}" y="${cy - 2}" text-anchor="middle" class="donut-centre">${money(total)}</text>
  <text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-centre-sub">spent this month</text>
</svg>`;
}

export function legendList(slices, grandTotal) {
  const total = grandTotal ?? slices.reduce((sum, s) => sum + s.spent, 0);
  return `<ul class="legend">${slices
    .map(
      (s) =>
        `<li><span class="dot" style="background:${s.color}"></span>${s.label}` +
        `<span class="pct">${total > 0 ? pct(s.spent / total) : '0%'}</span>` +
        `<span class="amt">${money(s.spent)}</span></li>`,
    )
    .join('')}</ul>`;
}

export function trendBars(months, currentLabel) {
  const max = Math.max(...months.map((m) => m.value));
  return `<div class="chart-bars" role="img" aria-label="Monthly spending, June to November 2026">${months
    .map((m) => {
      const height = max > 0 ? Math.round((m.value / max) * 100) : 0;
      const current = m.label === currentLabel;
      return `<div class="col${current ? ' current' : ''}">` +
        `<span class="val val-full">${money(m.value)}</span>` +
        `<span class="val val-short">$${(m.value / 1000).toFixed(2)}k</span>` +
        `<div class="bar" style="height:${height}%"></div>` +
        `<span class="mon">${m.label}${current ? ' ★' : ''}</span></div>`;
    })
    .join('')}</div>`;
}
