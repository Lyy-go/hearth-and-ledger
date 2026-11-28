// Charts drawn as plain SVG from the ledger's numbers — no chart library, no
// network, nothing to load. A donut for "where the money went" and a horizontal
// bar for "planned vs actual" per category.

import { money, pct } from './format.js';

const PALETTE = [
  '#1d4d3b', '#2f7d5b', '#d97706', '#b45309', '#7c9a6d',
  '#4a6fa5', '#8a6fb8', '#c0564f', '#3f8f7a', '#a67c52',
  '#5b7d6e', '#946b2d', '#6b8e23', '#2e6f73', '#9c6644',
];

// Donut: one ring segment per category, sized by its actual spend.
// `slices` is [{ label, value, color }]; the centre shows the total.
export function donutChart(slices, total) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const rings = slices.map((slice) => {
    const share = slice.value / total;
    const length = share * circumference;
    const ring = `<circle cx="100" cy="100" r="${radius}" fill="none" stroke="${slice.color}" ` +
      `stroke-width="26" stroke-dasharray="${length.toFixed(1)} ${(circumference - length).toFixed(1)}" ` +
      `stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += length;
    return ring;
  }).join('');
  return `<svg class="donut" viewBox="0 0 200 200" role="img" aria-label="Spending by category, total ${money(total)}">
    ${rings}
    <text x="100" y="94" text-anchor="middle" class="donut-total">${money(total)}</text>
    <text x="100" y="116" text-anchor="middle" class="donut-label">spent in November</text>
  </svg>`;
}

// Legend rows to sit beside the donut.
export function donutLegend(slices, total) {
  return '<ul class="legend">' + slices.map((slice) => `
    <li><span class="swatch" style="background:${slice.color}"></span>
    <span class="legend-label">${slice.label}</span>
    <span class="legend-value">${money(slice.value)} · ${pct(slice.value, total)}%</span></li>`).join('') + '</ul>';
}

// One planned-vs-actual bar: the planned amount is the full track, the actual
// amount fills it, and overspend spills past the end in red.
export function planBar(actual, planned) {
  const fill = Math.min(100, (actual / planned) * 100);
  const over = actual > planned;
  return `<div class="planbar" role="img" aria-label="Spent ${money(actual)} of ${money(planned)} planned">
    <div class="planbar-fill ${over ? 'over' : ''}" style="width:${fill.toFixed(1)}%"></div>
    ${over ? '<div class="planbar-over" style="width:' + Math.min(20, ((actual - planned) / planned) * 100).toFixed(1) + '%"></div>' : ''}
  </div>`;
}
