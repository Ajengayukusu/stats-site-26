// Charts drawn as inline SVG with plain JavaScript — no library, no canvas,
// no network. Each builder returns an SVG string the views drop into the
// page. Every chart labels its values on the chart itself, so a screenshot
// of the page carries the figures, not just the shapes.

const PALETTE = ['#b5341f', '#14666b', '#d9a441', '#4a6fa5', '#6d9e5f', '#7d5ba6', '#c96f2e', '#3f8f7a', '#96506e', '#5d737e'];

export function fmt(n, digits = 0) {
  return n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function niceMax(v) {
  if (v <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(v)));
  const unit = v / pow;
  const step = unit <= 1 ? 1 : unit <= 2 ? 2 : unit <= 2.5 ? 2.5 : unit <= 5 ? 5 : 10;
  return step * pow;
}

// Vertical bar chart for a year series. Handles negative values (the 2020
// growth dip) by drawing a zero line and hanging those bars below it.
export function barChart(series, opts = {}) {
  const w = 720, h = 300, padL = 46, padR = 10, padT = 26, padB = 34;
  const values = series.points.map((p) => p.value);
  const rawMax = Math.max(...values, 0);
  const rawMin = Math.min(...values, 0);
  const top = niceMax(rawMax * 1.15);
  const bottom = rawMin < 0 ? -niceMax(-rawMin * 1.4) : 0;
  const span = top - bottom;
  const y = (v) => padT + ((top - v) / span) * (h - padT - padB);
  const slot = (w - padL - padR) / series.points.length;
  const barW = Math.min(44, slot * 0.62);
  let out = `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${series.title}">`;
  for (let i = 0; i <= 4; i++) {
    const gv = bottom + (span * i) / 4;
    const gy = y(gv);
    out += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" class="${gv === 0 ? 'axis-zero' : 'grid'}"/>`;
    out += `<text x="${padL - 7}" y="${gy + 4}" class="tick" text-anchor="end">${fmt(gv, Math.abs(gv) < 10 && gv % 1 !== 0 ? 1 : 0)}</text>`;
  }
  series.points.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const yTop = y(Math.max(p.value, 0));
    const yBot = y(Math.min(p.value, 0));
    const neg = p.value < 0;
    out += `<rect x="${cx - barW / 2}" y="${yTop}" width="${barW}" height="${Math.max(2, yBot - yTop)}" rx="3" class="${neg ? 'bar-neg' : 'bar'}"><title>${p.year}: ${fmt(p.value, 2)} ${series.unit}</title></rect>`;
    out += `<text x="${cx}" y="${neg ? yBot + 15 : yTop - 7}" class="bar-label" text-anchor="middle">${fmt(p.value, p.value % 1 === 0 ? 0 : 2)}</text>`;
    out += `<text x="${cx}" y="${h - 10}" class="tick" text-anchor="middle">${p.year}</text>`;
  });
  return out + '</svg>';
}

// Line chart with dots and first/last value labels, for long series like
// population where bars would crowd.
export function lineChart(series, opts = {}) {
  const w = 720, h = 300, padL = 52, padR = 16, padT = 24, padB = 34;
  const values = series.points.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = Math.floor((min - (max - min) * 0.25) / 10) * 10;
  const hi = niceMax(max * 1.05);
  const xs = series.points.map((p) => p.year);
  const xMin = Math.min(...xs), xMax = Math.max(...xs);
  const x = (yr) => padL + ((yr - xMin) / (xMax - xMin)) * (w - padL - padR);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * (h - padT - padB);
  let out = `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${series.title}">`;
  for (let i = 0; i <= 4; i++) {
    const gv = lo + ((hi - lo) * i) / 4;
    const gy = y(gv);
    out += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" class="grid"/>`;
    out += `<text x="${padL - 7}" y="${gy + 4}" class="tick" text-anchor="end">${fmt(gv)}</text>`;
  }
  const path = series.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.year).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  out += `<path d="${path}" class="line"/>`;
  series.points.forEach((p, i) => {
    out += `<circle cx="${x(p.year)}" cy="${y(p.value)}" r="4" class="dot"><title>${p.year}: ${fmt(p.value, 1)} ${series.unit}</title></circle>`;
    const anchor = i === 0 ? 'start' : i === series.points.length - 1 ? 'end' : 'middle';
    out += `<text x="${x(p.year)}" y="${y(p.value) - 11}" class="bar-label" text-anchor="${anchor}">${fmt(p.value, 1)}</text>`;
    out += `<text x="${x(p.year)}" y="${h - 10}" class="tick" text-anchor="middle">${p.year}</text>`;
  });
  return out + '</svg>';
}

// Donut chart with a legend that carries the numbers; the slices alone
// would mean nothing in a screenshot.
export function donutChart(parts, opts = {}) {
  const size = 240, cx = size / 2, cy = size / 2, rO = 108, rI = 64;
  const total = parts.reduce((s, p) => s + p.share, 0);
  let angle = -Math.PI / 2;
  let slices = '';
  parts.forEach((p, i) => {
    const frac = p.share / total;
    const a2 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + rO * Math.cos(angle), y1 = cy + rO * Math.sin(angle);
    const x2 = cx + rO * Math.cos(a2), y2 = cy + rO * Math.sin(a2);
    const x3 = cx + rI * Math.cos(a2), y3 = cy + rI * Math.sin(a2);
    const x4 = cx + rI * Math.cos(angle), y4 = cy + rI * Math.sin(angle);
    slices += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${rO},${rO} 0 ${large} 1 ${x2.toFixed(1)},${y2.toFixed(1)} L${x3.toFixed(1)},${y3.toFixed(1)} A${rI},${rI} 0 ${large} 0 ${x4.toFixed(1)},${y4.toFixed(1)} Z" fill="${PALETTE[i % PALETTE.length]}"><title>${p.label}: ${fmt(p.share, 2)}%</title></path>`;
    angle = a2;
  });
  const legend = parts
    .map((p, i) => `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span><span class="legend-label">${p.label}</span><strong>${fmt(p.share, p.share % 1 === 0 ? 0 : 2)}%</strong></li>`)
    .join('');
  return `<div class="donut-wrap"><svg class="donut" viewBox="0 0 ${size} ${size}" role="img" aria-label="${opts.title || 'Share chart'}">${slices}<text x="${cx}" y="${cy - 2}" class="donut-total" text-anchor="middle">${opts.centerTop || ''}</text><text x="${cx}" y="${cy + 17}" class="donut-sub" text-anchor="middle">${opts.centerBottom || ''}</text></svg><ul class="legend">${legend}</ul></div>`;
}

// Population pyramid: male bars grow left from the centre line, female bars
// right, one row per age band, youngest at the top.
export function pyramidChart(pyramid) {
  const w = 720, rowH = 27, padT = 30, padB = 8;
  const h = padT + pyramid.bands.length * rowH + padB;
  const mid = w / 2;
  const gap = 34; // half-width of the centre gutter the age labels sit in
  const maxV = Math.max(...pyramid.bands.flatMap((b) => [b.male, b.female]));
  const scale = (mid - gap - 58) / niceMax(maxV);
  let out = `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${pyramid.title}">`;
  out += `<text x="${mid - gap - 6}" y="18" class="pyr-head" text-anchor="end">Male</text>`;
  out += `<text x="${mid + gap + 6}" y="18" class="pyr-head">Female</text>`;
  out += `<line x1="${mid}" y1="${padT - 6}" x2="${mid}" y2="${h - padB}" class="grid"/>`;
  pyramid.bands.forEach((b, i) => {
    const y0 = padT + i * rowH;
    const mw = b.male * scale, fw = b.female * scale;
    out += `<rect x="${(mid - gap - mw).toFixed(1)}" y="${y0 + 3}" width="${mw.toFixed(1)}" height="${rowH - 7}" rx="3" class="pyr-male"><title>Age ${b.age}, male: ${b.male}%</title></rect>`;
    out += `<rect x="${mid + gap}" y="${y0 + 3}" width="${fw.toFixed(1)}" height="${rowH - 7}" rx="3" class="pyr-female"><title>Age ${b.age}, female: ${b.female}%</title></rect>`;
    out += `<text x="${mid - gap - mw - 7}" y="${y0 + rowH / 2 + 4}" class="tick" text-anchor="end">${b.male.toFixed(1)}</text>`;
    out += `<text x="${mid + gap + fw + 7}" y="${y0 + rowH / 2 + 4}" class="tick">${b.female.toFixed(1)}</text>`;
    out += `<text x="${mid}" y="${y0 + rowH / 2 + 4}" class="pyr-age" text-anchor="middle">${b.age}</text>`;
  });
  return out + '</svg>';
}

// Horizontal ranked bars for the province top-10 on the overview page.
export function rankBars(rows, opts = {}) {
  const w = 720, rowH = 34, padT = 6;
  const h = padT + rows.length * rowH + 4;
  const maxV = Math.max(...rows.map((r) => r.value));
  const labelW = 168, valueW = 92;
  const scale = (w - labelW - valueW) / maxV;
  let out = `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${opts.title || 'Ranking'}">`;
  rows.forEach((r, i) => {
    const y0 = padT + i * rowH;
    out += `<text x="${labelW - 10}" y="${y0 + rowH / 2 + 4}" class="rank-name" text-anchor="end">${r.label}</text>`;
    out += `<rect x="${labelW}" y="${y0 + 6}" width="${Math.max(3, r.value * scale).toFixed(1)}" height="${rowH - 13}" rx="3" class="${i === 0 ? 'bar-top' : 'bar'}"/>`;
    out += `<text x="${labelW + r.value * scale + 9}" y="${y0 + rowH / 2 + 4}" class="bar-label">${r.display}</text>`;
  });
  return out + '</svg>';
}
