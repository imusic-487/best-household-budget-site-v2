// NestEgg router: hash routes, the month picker, and every control on every page.
// Rendering is pages.js; this file only decides which page shows and what a click does.
import { MONTHS } from './seed.js';
import {
  addToGoal,
  addTransaction,
  categoryOf,
  deleteTransaction,
  escapeHtml,
  monthLabel,
  monthTransactions,
  money,
  saveState,
  setBudget,
  state,
  toggleBill,
} from './state.js';
import {
  pageBills,
  pageBudgets,
  pageDashboard,
  pageInsights,
  pageSavings,
  pageSpending,
} from './pages.js';

const NAV = [
  { route: '', label: 'Dashboard', render: pageDashboard },
  { route: 'spending', label: 'Spending', render: pageSpending },
  { route: 'budgets', label: 'Budgets', render: pageBudgets },
  { route: 'bills', label: 'Bills', render: pageBills },
  { route: 'savings', label: 'Savings', render: pageSavings },
  { route: 'insights', label: 'Insights', render: pageInsights },
];

const app = document.getElementById('app');
const navEl = document.getElementById('nav');
const monthEl = document.getElementById('month-picker');

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, '').split('/')[0];
  return NAV.some((n) => n.route === hash) ? hash : '';
}

function renderNav(route) {
  navEl.innerHTML = NAV.map(
    (n) =>
      `<a href="#/${n.route}"${n.route === route ? ' aria-current="page"' : ''}>${n.label}</a>`,
  ).join('');
}

function renderMonthPicker() {
  monthEl.innerHTML = MONTHS.map(
    (m) =>
      `<button class="month-btn" type="button" data-month="${m.id}" aria-pressed="${m.id === state.month}">${m.label}</button>`,
  ).join('');
}

function render() {
  const route = currentRoute();
  const page = NAV.find((n) => n.route === route) || NAV[0];
  renderNav(route);
  renderMonthPicker();
  app.innerHTML = page.render();
  document.title = `NestEgg — ${page.label} · ${monthLabel(state.month)}`;
  wirePage(route);
}

function rerender() {
  render();
}

function filterTxList() {
  const search = (document.getElementById('tx-search')?.value || '').trim().toLowerCase();
  const cat = document.getElementById('tx-filter')?.value || '';
  const list = document.getElementById('tx-list');
  if (!list) return;
  const txs = monthTransactions(state.month).filter(
    (t) =>
      (cat === '' || t.category === cat) &&
      (search === '' || t.desc.toLowerCase().includes(search)),
  );
  if (txs.length === 0) {
    list.innerHTML = '<p class="empty">No expenses match that search.</p>';
    return;
  }
  list.innerHTML = `<table>
<thead><tr><th>Date</th><th>What</th><th class="hide-phone">Category</th><th class="num">Amount</th><th></th></tr></thead>
<tbody>${txs
    .map(
      (t) => `<tr>
<td>${escapeHtml(t.date.slice(5))}</td>
<td>${escapeHtml(t.desc)}</td>
<td class="hide-phone"><span class="tag">${escapeHtml(categoryOf(t.category).label)}</span></td>
<td class="num">${money(t.amount)}</td>
<td class="num"><button class="btn-danger btn-small" data-delete-tx="${escapeHtml(t.id)}" type="button">Delete</button></td>
</tr>`,
    )
    .join('')}</tbody></table>`;
}

function wirePage(route) {
  // Add an expense.
  const addForm = document.getElementById('add-tx-form');
  if (addForm) {
    addForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(addForm);
      const desc = String(data.get('desc') || '').trim();
      const amount = Number(data.get('amount'));
      const category = String(data.get('category') || 'other');
      const date = String(data.get('date') || '2026-11-26');
      const note = document.getElementById('add-tx-note');
      if (!desc || !(amount > 0) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        if (note) note.textContent = 'Fill in a name, an amount above $0 and a date.';
        return;
      }
      addTransaction({ desc, category, amount, date });
      if (date.slice(0, 7) !== state.month) state.month = date.slice(0, 7);
      saveState();
      rerender();
    });
  }

  // Search and filter on the Spending page.
  const search = document.getElementById('tx-search');
  const filter = document.getElementById('tx-filter');
  if (search) search.addEventListener('input', filterTxList);
  if (filter) filter.addEventListener('change', filterTxList);

  // Add money to a savings goal.
  for (const form of document.querySelectorAll('[data-goal-form]')) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const amount = Number(new FormData(form).get('amount'));
      if (amount > 0) {
        addToGoal(form.getAttribute('data-goal-form'), amount);
        rerender();
      }
    });
  }
}

// One delegated listener for the buttons that live inside rendered HTML.
document.addEventListener('click', (event) => {
  const target = event.target.closest('button');
  if (!target) return;

  if (target.hasAttribute('data-month')) {
    state.month = target.getAttribute('data-month');
    saveState();
    rerender();
    return;
  }

  if (target.hasAttribute('data-delete-tx')) {
    deleteTransaction(target.getAttribute('data-delete-tx'));
    rerender();
    return;
  }

  if (target.hasAttribute('data-toggle-bill')) {
    toggleBill(target.getAttribute('data-toggle-bill'));
    rerender();
    return;
  }

  if (target.hasAttribute('data-edit-budget')) {
    const id = target.getAttribute('data-edit-budget');
    const current = state.budgets[id] ?? 0;
    const next = window.prompt(`Monthly limit for ${categoryOf(id).label} (current ${money(current)}):`, String(current));
    if (next === null) return;
    const value = Number(next);
    if (Number.isFinite(value) && value >= 0) {
      setBudget(id, value);
      rerender();
    }
    return;
  }
});

window.addEventListener('hashchange', render);
render();
