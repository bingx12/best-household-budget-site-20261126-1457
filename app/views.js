// Page views for Dompet Keluarga. Each view is a function of the app state and
// returns HTML; main.js owns the state and wires the controls. Nothing here
// fetches anything — every figure comes from data.js or from the user's own edits.

import { CATEGORIES, GOALS, MONTHS, PLANNER, TIPS } from './data.js';
import { budgetBars, categoryDonut, monthlyBars, savingsLine } from './charts.js';

export const fmt = (n) =>
  'Rp ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const catById = (id) => CATEGORIES.find((c) => c.id === id) || { label: id, color: '#6b7280' };

export const monthLabel = (id) => (MONTHS.find((m) => m.id === id) || {}).label || id;

export function monthTx(state, month) {
  return state.tx.filter((t) => t.date.startsWith(month));
}

export function monthIncome(state, month) {
  return monthTx(state, month).filter((t) => t.kind === 'income').reduce((a, t) => a + t.amount, 0);
}

export function monthSpending(state, month) {
  return monthTx(state, month).filter((t) => t.kind === 'expense').reduce((a, t) => a + t.amount, 0);
}

export function monthSeries(state) {
  return MONTHS.map((m) => {
    const income = monthIncome(state, m.id);
    const spending = monthSpending(state, m.id);
    return { label: m.label.replace(' 2026', ''), income, spending, rate: income ? ((income - spending) / income) * 100 : 0 };
  });
}

function monthOptions(state) {
  return MONTHS.map((m) => `<option value="${m.id}" ${m.id === state.month ? 'selected' : ''}>${m.label}</option>`).join('');
}

function monthPicker(state) {
  return `<label class="month-pick">Bulan <select id="month-select" aria-label="Pilih bulan">${monthOptions(state)}</select></label>`;
}

// ---------- Overview ----------
export function overviewView(state) {
  const income = monthIncome(state, state.month);
  const spending = monthSpending(state, state.month);
  const saved = income - spending;
  const rate = income ? ((saved / income) * 100).toFixed(1).replace('.', ',') : '0';
  const series = monthSeries(state);
  const catTotals = CATEGORIES.map((c) => ({
    ...c,
    actual: monthTx(state, state.month).filter((t) => t.kind === 'expense' && t.cat === c.id).reduce((a, t) => a + t.amount, 0),
  })).filter((c) => c.actual > 0).sort((a, b) => b.actual - a.actual);
  const top3 = catTotals.slice(0, 3);
  const recent = monthTx(state, state.month).slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  const tabungan = catTotals.find((c) => c.id === 'tabungan');
  return `<h1>Ringkasan ${monthLabel(state.month)}</h1>
  <p class="lede">Anggaran ${HOUSEHOLD_NAME} — ${HOUSEHOLD_MEMBERS}. Semua angka dalam rupiah, dicatat dari struk dan mutasi bank keluarga.</p>
  <div class="toolbar">${monthPicker(state)}</div>
  <section class="kpis" aria-label="Ringkasan bulan ini">
    <div class="kpi"><span class="kpi-label">Pemasukan</span><span class="kpi-value green">${fmt(income)}</span><span class="kpi-sub">Gaji Ayah Rp 9 jt + Ibu Rp 3,5 jt</span></div>
    <div class="kpi"><span class="kpi-label">Pengeluaran</span><span class="kpi-value red">${fmt(spending)}</span><span class="kpi-sub">Termasuk tabungan Rp 2,5 jt</span></div>
    <div class="kpi"><span class="kpi-label">Sisa / ditabung</span><span class="kpi-value teal">${fmt(saved)}</span><span class="kpi-sub">Tingkat tabungan ${rate}% dari pemasukan</span></div>
    <div class="kpi"><span class="kpi-label">Tabungan bulan ini</span><span class="kpi-value">${fmt(tabungan ? tabungan.actual : 0)}</span><span class="kpi-sub">Target Rp 2,5 jt — ${tabungan && tabungan.actual >= 2500000 ? 'tercapai' : 'belum tercapai'}</span></div>
  </section>
  <section class="card"><h2>Pemasukan vs pengeluaran</h2>${monthlyBars(series)}
  <p class="note">Enam bulan terakhir: pengeluaran selalu di bawah pemasukan. Bulan dengan pemasukan tertinggi adalah September 2026 (Rp 13,25 jt, ada freelance Rp 750 ribu).</p></section>
  <div class="two-col">
    <section class="card"><h2>Kategori terbesar bulan ini</h2>
      <ol class="top-list">${top3.map((c, i) => `<li><span class="rank">${i + 1}</span><span class="sw" style="background:${c.color}"></span>${c.label}<strong>${fmt(c.actual)}</strong></li>`).join('')}</ol>
      <p><a href="#/budget">Lihat semua anggaran kategori &rarr;</a></p></section>
    <section class="card"><h2>Transaksi terakhir</h2>
      <ul class="recent">${recent.map((t) => `<li><span class="tx-date">${t.date.slice(8)}</span> ${esc(t.desc)} <strong class="${t.kind}">${t.kind === 'income' ? '+' : '−'}${fmt(t.amount)}</strong></li>`).join('')}</ul>
      <p><a href="#/transactions">Semua transaksi &rarr;</a></p></section>
  </div>`;
}

const HOUSEHOLD_NAME = 'Keluarga Santoso';
const HOUSEHOLD_MEMBERS = 'Ayah, Ibu, Putri (12 th), Budi (8 th) — Jakarta Selatan';

// ---------- Transactions ----------
export function transactionsView(state) {
  const rows = monthTx(state, state.month).slice().sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  const filtered = rows.filter((t) => {
    if (state.filter.cat !== 'all' && t.cat !== state.filter.cat) return false;
    if (state.filter.kind !== 'all' && t.kind !== state.filter.kind) return false;
    if (state.filter.q && !t.desc.toLowerCase().includes(state.filter.q.toLowerCase())) return false;
    return true;
  });
  let balance = 0;
  const withBalance = filtered.slice().reverse().map((t) => {
    balance += t.kind === 'income' ? t.amount : -t.amount;
    return { ...t, balance };
  }).reverse();
  const catOptions = `<option value="all">Semua kategori</option>` + CATEGORIES.map((c) => `<option value="${c.id}" ${state.filter.cat === c.id ? 'selected' : ''}>${c.label}</option>`).join('');
  const totalIn = filtered.filter((t) => t.kind === 'income').reduce((a, t) => a + t.amount, 0);
  const totalOut = filtered.filter((t) => t.kind === 'expense').reduce((a, t) => a + t.amount, 0);
  return `<h1>Transaksi ${monthLabel(state.month)}</h1>
  <p class="lede">Setiap rupiah masuk dan keluar dicatat di sini. Saldo berjalan dihitung dari awal bulan — pemasukan menambah, pengeluaran mengurangi.</p>
  <div class="toolbar">${monthPicker(state)}
    <label> Kategori <select id="filter-cat">${catOptions}</select></label>
    <label> Jenis <select id="filter-kind"><option value="all" ${state.filter.kind === 'all' ? 'selected' : ''}>Semua</option><option value="income" ${state.filter.kind === 'income' ? 'selected' : ''}>Pemasukan</option><option value="expense" ${state.filter.kind === 'expense' ? 'selected' : ''}>Pengeluaran</option></select></label>
    <label> Cari <input id="filter-q" type="search" placeholder="mis. pasar, SPP, bensin" value="${esc(state.filter.q)}"></label>
  </div>
  <p class="totals">Menampilkan <strong>${filtered.length}</strong> dari ${rows.length} transaksi · Masuk <strong class="green">${fmt(totalIn)}</strong> · Keluar <strong class="red">${fmt(totalOut)}</strong> · Saldo akhir <strong>${fmt(totalIn - totalOut)}</strong></p>
  <section class="card"><h2>Tambah transaksi</h2>
  <form id="add-form" class="add-form">
    <label>Tanggal <input type="date" name="date" value="${state.month}-28" required></label>
    <label>Keterangan <input type="text" name="desc" placeholder="mis. Belanja mingguan — pasar" required maxlength="80"></label>
    <label>Kategori <select name="cat">${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}</select></label>
    <label>Jenis <select name="kind"><option value="expense">Pengeluaran</option><option value="income">Pemasukan</option></select></label>
    <label>Jumlah (Rp) <input type="number" name="amount" min="1000" step="1000" placeholder="150000" required></label>
    <button type="submit" class="btn">+ Tambah</button>
  </form>
  <p class="note" id="add-msg" role="status"></p></section>
  <div class="table-wrap"><table class="tx-table">
    <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th>Jumlah</th><th>Saldo berjalan</th><th>Aksi</th></tr></thead>
    <tbody>${withBalance.map((t) => `<tr data-id="${t.id}">
      <td>${t.date}</td><td class="tx-desc">${esc(t.desc)}</td><td>${t.kind === 'income' ? '—' : `<span class="sw" style="background:${catById(t.cat).color}"></span>${catById(t.cat).label}`}</td>
      <td class="${t.kind}">${t.kind === 'income' ? '+' : '−'}${fmt(t.amount)}</td><td>${fmt(t.balance)}</td>
      <td><button class="btn-small" data-edit="${t.id}">Ubah</button> <button class="btn-small danger" data-del="${t.id}">Hapus</button></td></tr>`).join('') || `<tr><td colspan="6" class="empty">Tidak ada transaksi yang cocok dengan filter ini. <button class="btn-small" id="reset-filter">Reset filter</button></td></tr>`}</tbody>
  </table></div>
  <dialog id="edit-dialog"><form method="dialog" id="edit-form">
    <h3>Ubah transaksi</h3>
    <input type="hidden" name="id">
    <label>Tanggal <input type="date" name="date" required></label>
    <label>Keterangan <input type="text" name="desc" required maxlength="80"></label>
    <label>Kategori <select name="cat">${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}</select></label>
    <label>Jenis <select name="kind"><option value="expense">Pengeluaran</option><option value="income">Pemasukan</option></select></label>
    <label>Jumlah (Rp) <input type="number" name="amount" min="1000" step="1000" required></label>
    <div class="dialog-actions"><button class="btn" value="save">Simpan</button> <button class="btn-small" value="cancel" formnovalidate>Batal</button></div>
  </form></dialog>`;
}

// ---------- Budget ----------
export function budgetView(state) {
  const rows = CATEGORIES.map((c) => ({
    ...c,
    actual: monthTx(state, state.month).filter((t) => t.kind === 'expense' && t.cat === c.id).reduce((a, t) => a + t.amount, 0),
  }));
  const plannedTotal = rows.reduce((a, r) => a + r.planned, 0);
  const actualTotal = rows.reduce((a, r) => a + r.actual, 0);
  const over = rows.filter((r) => r.actual > r.planned);
  return `<h1>Anggaran per kategori — ${monthLabel(state.month)}</h1>
  <p class="lede">Anggaran disusun tiap awal bulan dari gaji Rp 12,5 juta. Bar abu-abu adalah rencana, bar berwarna adalah realisasi.</p>
  <div class="toolbar">${monthPicker(state)}</div>
  <section class="kpis"><div class="kpi"><span class="kpi-label">Total rencana</span><span class="kpi-value">${fmt(plannedTotal)}</span><span class="kpi-sub">8 kategori, termasuk tabungan</span></div>
  <div class="kpi"><span class="kpi-label">Total realisasi</span><span class="kpi-value ${actualTotal > plannedTotal ? 'red' : ''}">${fmt(actualTotal)}</span><span class="kpi-sub">${actualTotal > plannedTotal ? 'Melebihi rencana ' + fmt(actualTotal - plannedTotal) : 'Di bawah rencana ' + fmt(plannedTotal - actualTotal)}</span></div>
  <div class="kpi"><span class="kpi-label">Kategori melebihi anggaran</span><span class="kpi-value">${over.length}</span><span class="kpi-sub">${over.length ? over.map((r) => r.label).join(', ') : 'Tidak ada — semua kategori aman'}</span></div></section>
  <section class="card"><h2>Rencana vs realisasi</h2>${budgetBars(rows)}</section>`;
}

// ---------- Charts ----------
export function chartsView(state) {
  const series = monthSeries(state);
  const slices = CATEGORIES.map((c) => ({
    label: c.label,
    color: c.color,
    value: monthTx(state, state.month).filter((t) => t.kind === 'expense' && t.cat === c.id).reduce((a, t) => a + t.amount, 0),
  })).filter((s) => s.value > 0).sort((a, b) => b.value - a.value);
  const chart = state.chartMode === 'line' ? savingsLine(series) : monthlyBars(series);
  return `<h1>Grafik — ${monthLabel(state.month)}</h1>
  <p class="lede">Tren enam bulan terakhir, digambar langsung dari angka transaksi — bukan gambar tempelan.</p>
  <div class="toolbar">${monthPicker(state)}
    <span class="seg" role="group" aria-label="Jenis grafik tren">
      <button data-chart="bars" class="${state.chartMode === 'bars' ? 'active' : ''}">Batang</button>
      <button data-chart="line" class="${state.chartMode === 'line' ? 'active' : ''}">Tingkat tabungan</button>
    </span></div>
  <section class="card"><h2>${state.chartMode === 'line' ? 'Tingkat tabungan per bulan' : 'Pemasukan vs pengeluaran per bulan'}</h2>${chart}
  <p class="note">${state.chartMode === 'line' ? 'Tingkat tabungan = (pemasukan − pengeluaran) ÷ pemasukan. November 2026 paling tinggi karena pengeluaran hiburan dan makan di luar ditekan.' : 'Pemasukan stabil Rp 12,5 juta per bulan; September 2026 naik karena ada freelance Rp 750 ribu.'}</p></section>
  <section class="card"><h2>Pembagian pengeluaran — ${monthLabel(state.month)}</h2>${categoryDonut(slices)}
  <p class="note">Belanja harian selalu jadi porsi terbesar (sekitar sepertiga pengeluaran). Tabungan dihitung sebagai pengeluaran di sini karena uangnya langsung dipindah ke rekening lain.</p></section>`;
}

// ---------- Savings goals ----------
export function goalsView(state) {
  const totalSaved = state.goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = state.goals.reduce((a, g) => a + g.target, 0);
  return `<h1>Target tabungan</h1>
  <p class="lede">Empat tujuan yang sedang dikumpulkan keluarga ini. Setiap setoran menambah progres — dan mengubah total di bawah ini.</p>
  <section class="kpis"><div class="kpi"><span class="kpi-label">Terkumpul semua tujuan</span><span class="kpi-value teal">${fmt(totalSaved)}</span><span class="kpi-sub">dari target total ${fmt(totalTarget)}</span></div>
  <div class="kpi"><span class="kpi-label">Progres keseluruhan</span><span class="kpi-value">${Math.round((totalSaved / totalTarget) * 100)}%</span><span class="kpi-sub">Dana pendidikan anak paling dekat selesai</span></div></section>
  <div class="goals">${state.goals.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    return `<section class="card goal-card"><h2>${esc(g.name)}</h2><p class="note">${esc(g.note)}</p>
    <div class="bar-track big"><div class="bar-actual teal" style="width:${Math.min(100, pct)}%"></div></div>
    <p class="goal-nums"><strong>${fmt(g.saved)}</strong> dari ${fmt(g.target)} · <strong>${pct}%</strong> · kurang ${fmt(Math.max(0, g.target - g.saved))}</p>
    <form class="goal-form" data-goal="${g.id}"><label>Tambah setoran (Rp) <input type="number" name="amount" min="10000" step="10000" placeholder="100000" required></label>
    <button type="submit" class="btn">+ Setor</button></form>
    <p class="note" data-msg="${g.id}" role="status"></p></section>`;
  }).join('')}</div>`;
}

// ---------- Planner & tips ----------
export function plannerView(state) {
  const income = PLANNER.income;
  const p = state.planner;
  const amount = (pct) => Math.round((income * pct) / 100);
  const sum = p.needs + p.wants + p.savings;
  return `<h1>Perencana 50/30/20</h1>
  <p class="lede">Aturan praktis: 50% kebutuhan, 30% keinginan, 20% tabungan — dihitung dari pemasukan ${fmt(income)} per bulan. Geser pengatur di bawah dan lihat angkanya berubah.</p>
  <section class="card"><h2>Atur pembagianmu</h2>
  <p class="totals">Total pembagian: <strong class="${sum === 100 ? 'green' : 'red'}">${sum}%</strong> ${sum === 100 ? '— pas 100%, siap dipakai.' : '— harus tepat 100% supaya anggarannya seimbang.'}</p>
  ${[['needs', 'Kebutuhan', PLANNER.needs.items], ['wants', 'Keinginan', PLANNER.wants.items], ['savings', 'Tabungan & dana darurat', PLANNER.savings.items]].map(([key, label, items]) => `
    <div class="slider-row"><label for="plan-${key}">${label} — <strong id="plan-${key}-val">${p[key]}% · ${fmt(amount(p[key]))}</strong></label>
    <input type="range" id="plan-${key}" data-plan="${key}" min="0" max="80" step="5" value="${p[key]}">
    <p class="note">${items}</p></div>`).join('')}
  <div class="plan-bars">${[['needs', '#2563eb'], ['wants', '#d97706'], ['savings', '#0f766e']].map(([key, color]) => `<div class="plan-bar" style="width:${p[key]}%;background:${color}" title="${key}: ${p[key]}%"></div>`).join('')}</div>
  <p class="note">Perbandingan keluarga ini bulan November 2026: kebutuhan ~58%, keinginan ~13%, tabungan 20% — kebutuhannya di atas 50% karena SPP dan les anak, tapi tabungan tetap dijaga 20%.</p></section>
  <section class="card"><h2>Tips hemat keluarga</h2>
  <ol class="tips">${TIPS.map((t) => `<li><strong>${esc(t.title)}</strong><p>${esc(t.body)}</p></li>`).join('')}</ol></section>`;
}

export function notFoundView() {
  return `<h1>Halaman tidak ditemukan</h1><p class="lede">Alamat ini tidak ada di situs Dompet Keluarga. <a href="#/">Kembali ke ringkasan</a>.</p>`;
}

export { GOALS };
