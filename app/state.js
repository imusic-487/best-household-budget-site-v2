// NestEgg state: loads the seed once, keeps the household's edits in localStorage,
// and answers every "how much?" question the pages ask. Nothing here touches the network.
import { BUDGETS, BILLS, CATEGORIES, GOALS, INCOME, MONTHS, TRANSACTIONS } from './seed.js';

const STORAGE_KEY = 'nestegg-v1';

function freshState() {
  return {
    month: '2026-11',
    transactions: structuredClone(TRANSACTIONS),
    budgets: { ...BUDGETS },
    bills: structuredClone(BILLS),
    goals: structuredClone(GOALS),
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return freshState();
    return { ...freshState(), ...parsed };
  } catch {
    return freshState();
  }
}

export const state = loadState();

export function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetState() {
  const fresh = freshState();
  state.month = fresh.month;
  state.transactions = fresh.transactions;
  state.budgets = fresh.budgets;
  state.bills = fresh.bills;
  state.goals = fresh.goals;
  saveState();
}

export function monthLabel(id) {
  return (MONTHS.find((m) => m.id === id) || MONTHS[0]).label;
}

export function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, label: id, color: '#a8a29e' };
}

export function monthTransactions(monthId) {
  return state.transactions
    .filter((t) => t.month === monthId)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function monthIncome(monthId) {
  return INCOME.filter((i) => i.month === monthId).reduce((sum, i) => sum + i.amount, 0);
}

export function monthSpent(monthId) {
  return monthTransactions(monthId).reduce((sum, t) => sum + t.amount, 0);
}

export function monthSummary(monthId) {
  const income = monthIncome(monthId);
  const spent = monthSpent(monthId);
  const left = income - spent;
  const rate = income > 0 ? left / income : 0;
  return { income, spent, left, rate };
}

export function spendingByCategory(monthId) {
  const totals = new Map();
  for (const t of monthTransactions(monthId)) {
    totals.set(t.category, (totals.get(t.category) || 0) + t.amount);
  }
  return CATEGORIES
    .map((c) => ({ ...c, spent: totals.get(c.id) || 0, limit: state.budgets[c.id] ?? 0 }))
    .filter((c) => c.spent > 0 || c.limit > 0)
    .sort((a, b) => b.spent - a.spent);
}

export function budgetTotal() {
  return Object.values(state.budgets).reduce((sum, v) => sum + v, 0);
}

export function billsDue() {
  return state.bills.filter((b) => !b.paid).reduce((sum, b) => sum + b.amount, 0);
}

export function goalsTotal() {
  return state.goals.reduce((sum, g) => sum + g.saved, 0);
}

export function addTransaction({ desc, category, amount, date }) {
  const month = date.slice(0, 7);
  const tx = {
    id: `t-user-${Date.now()}`,
    month,
    date,
    desc: desc.trim(),
    category,
    amount: Math.round(amount * 100) / 100,
  };
  state.transactions.push(tx);
  saveState();
  return tx;
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState();
}

export function setBudget(categoryId, limit) {
  state.budgets[categoryId] = Math.max(0, Math.round(limit * 100) / 100);
  saveState();
}

export function toggleBill(id) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) {
    bill.paid = !bill.paid;
    saveState();
  }
  return bill;
}

export function addToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (goal && amount > 0) {
    goal.saved = Math.round((goal.saved + amount) * 100) / 100;
    saveState();
  }
  return goal;
}

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function pct(n) {
  return Math.round(n * 100) + '%';
}

export function escapeHtml(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
