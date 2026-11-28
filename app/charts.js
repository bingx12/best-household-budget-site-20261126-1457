// Hand-drawn SVG charts for Dompet Keluarga — no libraries, no network. Every
// chart is built from the numbers passed in, so the bars and lines always match
// the figures shown beside them.

const fmtShort = (n) => {
  if (n >= 1000000) return 'Rp ' + (n / 1000000).toFixed(1).replace('.', ',') + ' jt';
  if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return 'Rp ' + n;
};

// Monthly income-vs-spending grouped bar chart. `months` is an array of
// { label, income, spending }.
export function monthlyBars(months, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 64;
  const padB = 34;
  const padT = 18;
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spending))) * 1.08;
  const innerW = w - padL - 16;
  const innerH = h - padT - padB;
  const slot = innerW / months.length;
  const barW = Math.min(30, slot / 3.4);
  const y = (v) => padT + innerH - (v / max) * innerH;
  let grid = '';
  for (let i = 0; i <= 4; i++) {
    const v = (max / 1.08 / 4) * i;
    const gy = y(v);
    grid += `<line x1="${padL}" y1="${gy}" x2="${w - 16}" y2="${gy}" stroke="#e5e7eb" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#6b7280">${fmtShort(v)}</text>`;
  }
  let bars = '';
  months.forEach((m, i) => {
    const cx = padL + slot * i + slot / 2;
    bars += `<rect x="${cx - barW - 3}" y="${y(m.income)}" width="${barW}" height="${innerH - (y(m.income) - padT)}" rx="3" fill="#2f7d4f"><title>Pemasukan ${m.label}: ${fmtShort(m.income)}</title></rect>` +
      `<rect x="${cx + 3}" y="${y(m.spending)}" width="${barW}" height="${innerH - (y(m.spending) - padT)}" rx="3" fill="#c2410c"><title>Pengeluaran ${m.label}: ${fmtShort(m.spending)}</title></rect>` +
      `<text x="${cx}" y="${h - 12}" text-anchor="middle" font-size="12" fill="#374151">${m.label}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik pemasukan dan pengeluaran per bulan">${grid}${bars}</svg>` +
    `<p class="legend"><span class="sw" style="background:#2f7d4f"></span> Pemasukan &nbsp; <span class="sw" style="background:#c2410c"></span> Pengeluaran</p>`;
}

// Line chart of the savings rate (percent of income saved) across months.
export function savingsLine(months, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 260;
  const padL = 52;
  const padB = 34;
  const padT = 22;
  const innerW = w - padL - 16;
  const innerH = h - padT - padB;
  const max = Math.max(30, ...months.map((m) => m.rate)) * 1.15;
  const x = (i) => padL + (innerW * i) / (months.length - 1);
  const y = (v) => padT + innerH - (v / max) * innerH;
  let grid = '';
  for (let i = 0; i <= 3; i++) {
    const v = (max / 3) * i;
    const gy = y(v);
    grid += `<line x1="${padL}" y1="${gy}" x2="${w - 16}" y2="${gy}" stroke="#e5e7eb" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#6b7280">${Math.round(v)}%</text>`;
  }
  const pts = months.map((m, i) => `${x(i).toFixed(1)},${y(m.rate).toFixed(1)}`).join(' ');
  const dots = months.map((m, i) =>
    `<circle cx="${x(i)}" cy="${y(m.rate)}" r="5" fill="#0f766e" stroke="#fff" stroke-width="2"><title>${m.label}: ${m.rate.toFixed(1)}% ditabung</title></circle>` +
    `<text x="${x(i)}" y="${y(m.rate) - 12}" text-anchor="middle" font-size="12" font-weight="600" fill="#0f766e">${m.rate.toFixed(0)}%</text>` +
    `<text x="${x(i)}" y="${h - 12}" text-anchor="middle" font-size="12" fill="#374151">${m.label}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik tingkat tabungan per bulan">${grid}<polyline points="${pts}" fill="none" stroke="#0f766e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${dots}</svg>`;
}

// Donut of spending by category for one month. `slices` is an array of
// { label, value, color }.
export function categoryDonut(slices, opts = {}) {
  const size = opts.size || 300;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r - 46;
  const total = slices.reduce((a, s) => a + s.value, 0) || 1;
  let acc = 0;
  let arcs = '';
  slices.forEach((s) => {
    const frac = s.value / total;
    const a0 = acc * Math.PI * 2 - Math.PI / 2;
    const a1 = (acc + frac) * Math.PI * 2 - Math.PI / 2;
    acc += frac;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    arcs += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${s.color}"><title>${s.label}: ${fmtShort(s.value)} (${(frac * 100).toFixed(1)}%)</title></path>`;
  });
  const legend = slices.map((s) =>
    `<li><span class="sw" style="background:${s.color}"></span> ${s.label} — <strong>${fmtShort(s.value)}</strong> (${((s.value / total) * 100).toFixed(0)}%)</li>`).join('');
  return `<div class="donut-wrap"><svg class="chart donut" viewBox="0 0 ${size} ${size}" role="img" aria-label="Pembagian pengeluaran per kategori">${arcs}` +
    `<text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="13" fill="#6b7280">Total belanja</text>` +
    `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="17" font-weight="700" fill="#111827">${fmtShort(total)}</text></svg>` +
    `<ul class="donut-legend">${legend}</ul></div>`;
}

// Horizontal planned-vs-actual bars, one row per category.
export function budgetBars(rows) {
  return rows.map((r) => {
    const pct = r.planned ? Math.round((r.actual / r.planned) * 100) : 0;
    const over = pct > 100;
    const width = Math.min(100, pct);
    return `<div class="budget-row">
      <div class="budget-head"><span class="budget-cat"><span class="sw" style="background:${r.color}"></span>${r.label}</span>
      <span class="budget-nums">${fmtShort(r.actual)} / ${fmtShort(r.planned)} · <strong class="${over ? 'over' : 'ok'}">${pct}%</strong></span></div>
      <div class="bar-track"><div class="bar-plan" style="width:100%"></div><div class="bar-actual ${over ? 'over' : ''}" style="width:${width}%"></div></div>
      <p class="budget-note">${over ? `Melebihi anggaran ${fmtShort(r.actual - r.planned)} — kurangi minggu depan.` : `Masih dalam anggaran, sisa ${fmtShort(r.planned - r.actual)}.`}</p>
    </div>`;
  }).join('');
}
