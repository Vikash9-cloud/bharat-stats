// Canvas charts for BharatStats: one small drawing helper per chart type, no library.
// Every chart is drawn from the figures in data.js, with labelled axes and values, so
// a screenshot of a chart always shows what the numbers are.

const INK = '#1e2a5a';
const MUTED = '#5a6285';
const SAFFRON = '#e8761a';
const TEAL = '#0e7c7b';
const GREEN = '#2e7d32';
const GRID = '#d9dce8';

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(280, Math.round(rect.width));
  const height = canvas.dataset.height ? Number(canvas.dataset.height) : 260;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  return { ctx, width, height };
}

function axes(ctx, x0, y0, x1, y1, maxValue, unit) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= 4; i++) {
    const v = (maxValue * i) / 4;
    const y = y1 - ((y1 - y0) * i) / 4;
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    ctx.fillText(v >= 1000 ? (v / 1000).toFixed(1) + 'k' : String(Math.round(v)), x0 - 6, y);
  }
  ctx.textAlign = 'right';
  ctx.fillText(unit, x1, y0 - 14);
}

// Vertical bars with a value label on top of each bar.
export function drawBarChart(canvas, items, valueKey, labelKey, unit) {
  const { ctx, width, height } = setupCanvas(canvas);
  const padL = 44, padR = 10, padT = 28, padB = 30;
  const maxValue = Math.max(...items.map((d) => d[valueKey])) * 1.12;
  const x0 = padL, x1 = width - padR, y0 = padT, y1 = height - padB;
  axes(ctx, x0, y0, x1, y1, maxValue, unit);
  const slot = (x1 - x0) / items.length;
  const barW = Math.min(46, slot * 0.62);
  items.forEach((d, i) => {
    const h = ((y1 - y0) * d[valueKey]) / maxValue;
    const x = x0 + slot * i + (slot - barW) / 2;
    ctx.fillStyle = i % 2 ? TEAL : SAFFRON;
    ctx.fillRect(x, y1 - h, barW, h);
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(String(d[valueKey]), x + barW / 2, y1 - h - 4);
    ctx.fillStyle = MUTED;
    ctx.textBaseline = 'top';
    ctx.fillText(String(d[labelKey]), x + barW / 2, y1 + 6);
  });
}

// Line chart with a dot and value at every point.
export function drawLineChart(canvas, points, valueKey, labelKey, unit) {
  const { ctx, width, height } = setupCanvas(canvas);
  const padL = 44, padR = 16, padT = 28, padB = 30;
  const maxValue = Math.max(...points.map((d) => d[valueKey])) * 1.12;
  const minValue = 0;
  const x0 = padL, x1 = width - padR, y0 = padT, y1 = height - padB;
  axes(ctx, x0, y0, x1, y1, maxValue, unit);
  const xs = points.map((_, i) => x0 + ((x1 - x0) * i) / (points.length - 1));
  const ys = points.map((d) => y1 - ((y1 - y0) * (d[valueKey] - minValue)) / (maxValue - minValue));
  ctx.strokeStyle = SAFFRON;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  xs.forEach((x, i) => (i === 0 ? ctx.moveTo(x, ys[i]) : ctx.lineTo(x, ys[i])));
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  points.forEach((d, i) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(xs[i], ys[i], 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = SAFFRON;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.textBaseline = 'bottom';
    ctx.fillText(String(d[valueKey]), xs[i], ys[i] - 8);
    ctx.fillStyle = MUTED;
    ctx.textBaseline = 'top';
    ctx.fillText(String(d[labelKey]), xs[i], y1 + 6);
  });
}

// Donut with a legend; the legend carries the exact percentages.
export function drawDonut(canvas, slices) {
  const { ctx, width, height } = setupCanvas(canvas);
  const cx = 110, cy = height / 2, r = Math.min(88, height / 2 - 14), inner = r * 0.58;
  const colours = [TEAL, SAFFRON, GREEN];
  let start = -Math.PI / 2;
  slices.forEach((s, i) => {
    const sweep = (s.share / 100) * Math.PI * 2;
    ctx.fillStyle = colours[i % colours.length];
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, start + sweep);
    ctx.closePath();
    ctx.fill();
    start += sweep;
  });
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 15px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText('GVA', cx, cy - 8);
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillStyle = MUTED;
  ctx.fillText('2023–24', cx, cy + 10);
  slices.forEach((s, i) => {
    const y = 34 + i * 34;
    ctx.fillStyle = colours[i % colours.length];
    ctx.fillRect(218, y - 6, 14, 14);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${s.name} — ${s.share}%`, 240, y + 1);
  });
}
