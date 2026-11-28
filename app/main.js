// Dompet Keluarga — app shell: hash routing, state, and every control's wiring.
// The state starts from data.js and lives only in this session; adding, editing
// or deleting a transaction re-renders the page the user is on, so the figures,
// the running balance and the charts always agree with each other.
//
//   #/                Ringkasan bulan ini
//   #/transactions    Daftar & tambah/ubah/hapus transaksi
//   #/budget          Anggaran per kategori
//   #/charts          Grafik tren dan pembagian
//   #/goals           Target tabungan
//   #/planner         Perencana 50/30/20 + tips hemat
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CATEGORIES, EXPENSES, GOALS, INCOME, MONTHS, PLANNER } from './data.js';
import {
  budgetView, chartsView, esc, fmt, goalsView, monthLabel, notFoundView,
  overviewView, plannerView, transactionsView,
} from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('nav a')];

let nextId = 1;
const state = {
  month: '2026-11',
  chartMode: 'bars',
  filter: { cat: 'all', kind: 'all', q: '' },
  planner: { needs: PLANNER.needs.pct, wants: PLANNER.wants.pct, savings: PLANNER.savings.pct },
  goals: GOALS.map((g) => ({ ...g })),
  tx: [],
};

// Seed the ledger: income lines first, then expenses, in date order.
for (const month of MONTHS) {
  for (const inc of INCOME[month.id] || []) {
    state.tx.push({ id: nextId++, date: inc.date, desc: inc.desc, cat: 'tabungan', amount: inc.amount, kind: 'income' });
  }
}
for (const [date, desc, cat, amount] of EXPENSES) {
  state.tx.push({ id: nextId++, date, desc, cat, amount, kind: 'expense' });
}
state.tx.sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);

const ROUTES = [
  { hash: '#/', title: 'Ringkasan', view: overviewView },
  { hash: '#/transactions', title: 'Transaksi', view: transactionsView },
  { hash: '#/budget', title: 'Anggaran', view: budgetView },
  { hash: '#/charts', title: 'Grafik', view: chartsView },
  { hash: '#/goals', title: 'Target Tabungan', view: goalsView },
  { hash: '#/planner', title: 'Perencana', view: plannerView },
];

function route() {
  const hash = location.hash || '#/';
  const match = ROUTES.find((r) => hash === r.hash || hash.startsWith(r.hash + '?')) || null;
  const page = match || { title: 'Tidak ditemukan', view: notFoundView };
  document.title = `${page.title} | Dompet Keluarga — Anggaran Rumah Tangga`;
  for (const a of navLinks) a.classList.toggle('active', match !== null && a.getAttribute('href') === match.hash);
  return page;
}

function render() {
  window.__shotReady = false;
  const page = route();
  app.innerHTML = page.view(state);
  wire();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function rerender() {
  render();
}

// Month picker appears on several pages; all copies share the same state.
function wireMonthPicker() {
  const sel = document.getElementById('month-select');
  if (sel) sel.addEventListener('change', () => { state.month = sel.value; rerender(); });
}

function wire() {
  wireMonthPicker();
  const hash = location.hash || '#/';

  if (hash.startsWith('#/transactions')) {
    const cat = document.getElementById('filter-cat');
    const kind = document.getElementById('filter-kind');
    const q = document.getElementById('filter-q');
    if (cat) cat.addEventListener('change', () => { state.filter.cat = cat.value; rerender(); });
    if (kind) kind.addEventListener('change', () => { state.filter.kind = kind.value; rerender(); });
    if (q) q.addEventListener('input', () => { state.filter.q = q.value; rerender(); });
    const reset = document.getElementById('reset-filter');
    if (reset) reset.addEventListener('click', () => { state.filter = { cat: 'all', kind: 'all', q: '' }; rerender(); });

    const addForm = document.getElementById('add-form');
    if (addForm) addForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const fd = new FormData(addForm);
      const amount = Number(fd.get('amount'));
      const desc = String(fd.get('desc')).trim();
      if (!desc || !Number.isFinite(amount) || amount < 1000) return;
      state.tx.push({ id: nextId++, date: String(fd.get('date')), desc, cat: String(fd.get('cat')), amount, kind: String(fd.get('kind')) });
      state.tx.sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);
      rerender();
      const msg = document.getElementById('add-msg');
      if (msg) msg.textContent = `Tersimpan: ${desc} — ${fmt(amount)}. Saldo dan grafik sudah diperbarui.`;
    });

    const editDialog = document.getElementById('edit-dialog');
    const editForm = document.getElementById('edit-form');
    app.querySelectorAll('[data-del]').forEach((btn) => btn.addEventListener('click', () => {
      const id = Number(btn.dataset.del);
      state.tx = state.tx.filter((t) => t.id !== id);
      rerender();
    }));
    app.querySelectorAll('[data-edit]').forEach((btn) => btn.addEventListener('click', () => {
      const t = state.tx.find((x) => x.id === Number(btn.dataset.edit));
      if (!t || !editDialog || !editForm) return;
      editForm.id.value = String(t.id);
      editForm.date.value = t.date;
      editForm.desc.value = t.desc;
      editForm.cat.value = t.cat;
      editForm.kind.value = t.kind;
      editForm.amount.value = String(t.amount);
      editDialog.showModal();
    }));
    if (editForm) editForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      if (ev.submitter && ev.submitter.value === 'cancel') { editDialog.close(); return; }
      const fd = new FormData(editForm);
      const t = state.tx.find((x) => x.id === Number(fd.get('id')));
      if (!t) return;
      t.date = String(fd.get('date'));
      t.desc = String(fd.get('desc')).trim();
      t.cat = String(fd.get('cat'));
      t.kind = String(fd.get('kind'));
      t.amount = Number(fd.get('amount'));
      state.tx.sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);
      rerender();
    });
    if (editDialog) editDialog.addEventListener('click', (ev) => {
      if (ev.target === editDialog) editDialog.close();
    });
  }

  if (hash.startsWith('#/charts')) {
    app.querySelectorAll('[data-chart]').forEach((btn) => btn.addEventListener('click', () => {
      state.chartMode = btn.dataset.chart;
      rerender();
    }));
  }

  if (hash.startsWith('#/goals')) {
    app.querySelectorAll('.goal-form').forEach((form) => form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const fd = new FormData(form);
      const amount = Number(fd.get('amount'));
      const goal = state.goals.find((g) => g.id === form.dataset.goal);
      if (!goal || !Number.isFinite(amount) || amount < 10000) return;
      goal.saved += amount;
      rerender();
      const msg = document.querySelector(`[data-msg="${goal.id}"]`);
      if (msg) msg.textContent = `Setoran ${fmt(amount)} masuk ke ${goal.name}. Terkumpul sekarang ${fmt(goal.saved)} dari target ${fmt(goal.target)}.`;
    }));
  }

  if (hash.startsWith('#/planner')) {
    app.querySelectorAll('[data-plan]').forEach((slider) => slider.addEventListener('input', () => {
      state.planner[slider.dataset.plan] = Number(slider.value);
      const income = PLANNER.income;
      for (const key of ['needs', 'wants', 'savings']) {
        const label = document.getElementById(`plan-${key}-val`);
        if (label) label.textContent = `${state.planner[key]}% · ${fmt(Math.round((income * state.planner[key]) / 100))}`;
      }
      const total = document.querySelector('.totals strong');
      if (total) {
        const sum = state.planner.needs + state.planner.wants + state.planner.savings;
        total.textContent = `${sum}%`;
        total.className = sum === 100 ? 'green' : 'red';
      }
      const bars = document.querySelectorAll('.plan-bar');
      const keys = ['needs', 'wants', 'savings'];
      bars.forEach((bar, i) => { bar.style.width = `${state.planner[keys[i]]}%`; });
    }));
  }
}

window.addEventListener('hashchange', render);
render();
