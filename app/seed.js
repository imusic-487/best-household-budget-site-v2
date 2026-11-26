// NestEgg seed data: the Alvarez household's real November and October 2026 figures.
// All amounts are US dollars. state.js loads this once, then keeps the household's
// edits in localStorage, so every control on the site changes numbers the family sees.

export const HOUSEHOLD = {
  name: 'The Alvarez Household',
  members: ['Sofia', 'Daniel', 'Lucia'],
  currency: 'USD',
};

export const MONTHS = [
  { id: '2026-11', label: 'November 2026' },
  { id: '2026-10', label: 'October 2026' },
];

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#0e4f4a' },
  { id: 'groceries', label: 'Groceries', color: '#17807a' },
  { id: 'dining', label: 'Eating out', color: '#e8a13a' },
  { id: 'transport', label: 'Transport', color: '#3b7ea6' },
  { id: 'utilities', label: 'Utilities', color: '#7c6bb5' },
  { id: 'health', label: 'Health', color: '#2e7d4f' },
  { id: 'kids', label: 'Kids & school', color: '#b45309' },
  { id: 'fun', label: 'Fun & outings', color: '#c4537a' },
  { id: 'shopping', label: 'Shopping', color: '#64748b' },
  { id: 'subscriptions', label: 'Subscriptions', color: '#94a35a' },
  { id: 'other', label: 'Other', color: '#a8a29e' },
];

// Monthly budget limits per category (November; October shares the same plan).
export const BUDGETS = {
  housing: 1650,
  groceries: 700,
  dining: 200,
  transport: 260,
  utilities: 320,
  health: 120,
  kids: 100,
  fun: 90,
  shopping: 180,
  subscriptions: 40,
  other: 80,
};

// Monthly income: two salaries, paid on the 1st and the 15th.
export const INCOME = [
  { id: 'inc-1', month: '2026-11', date: '2026-11-01', source: 'Sofia — salary', amount: 3900 },
  { id: 'inc-2', month: '2026-11', date: '2026-11-15', source: 'Daniel — salary', amount: 2340 },
  { id: 'inc-3', month: '2026-10', date: '2026-10-01', source: 'Sofia — salary', amount: 3900 },
  { id: 'inc-4', month: '2026-10', date: '2026-10-15', source: 'Daniel — salary', amount: 2340 },
];

// Every expense is a real line the household entered.
export const TRANSACTIONS = [
  // ---- November 2026: 27 expenses, $3,380.92 in all ----
  { id: 't-nov-01', month: '2026-11', date: '2026-11-01', desc: 'Rent — Alvarez apartment', category: 'housing', amount: 1650.00 },
  { id: 't-nov-02', month: '2026-11', date: '2026-11-02', desc: 'GreenMart weekly shop', category: 'groceries', amount: 128.40 },
  { id: 't-nov-03', month: '2026-11', date: '2026-11-03', desc: 'Metro cards (2)', category: 'transport', amount: 72.00 },
  { id: 't-nov-04', month: '2026-11', date: '2026-11-04', desc: 'Electric bill — City Power', category: 'utilities', amount: 118.75 },
  { id: 't-nov-05', month: '2026-11', date: '2026-11-05', desc: 'Corner Bakery breakfast', category: 'dining', amount: 24.60 },
  { id: 't-nov-06', month: '2026-11', date: '2026-11-06', desc: 'Pharmacy — vitamins', category: 'health', amount: 46.20 },
  { id: 't-nov-07', month: '2026-11', date: '2026-11-07', desc: 'GreenMart weekly shop', category: 'groceries', amount: 96.35 },
  { id: 't-nov-08', month: '2026-11', date: '2026-11-08', desc: 'Petrol — Shell', category: 'transport', amount: 54.80 },
  { id: 't-nov-09', month: '2026-11', date: '2026-11-09', desc: 'Cinema — family night', category: 'fun', amount: 38.00 },
  { id: 't-nov-10', month: '2026-11', date: '2026-11-10', desc: 'Lucia school lunch', category: 'kids', amount: 42.00 },
  { id: 't-nov-11', month: '2026-11', date: '2026-11-11', desc: 'Internet — FiberNet', category: 'utilities', amount: 59.00 },
  { id: 't-nov-12', month: '2026-11', date: '2026-11-12', desc: 'Takeaway — Thai Garden', category: 'dining', amount: 47.90 },
  { id: 't-nov-13', month: '2026-11', date: '2026-11-13', desc: 'GreenMart weekly shop', category: 'groceries', amount: 133.55 },
  { id: 't-nov-14', month: '2026-11', date: '2026-11-14', desc: 'Kids shoes', category: 'shopping', amount: 58.99 },
  { id: 't-nov-15', month: '2026-11', date: '2026-11-15', desc: 'Gym — CityFit', category: 'health', amount: 35.00 },
  { id: 't-nov-16', month: '2026-11', date: '2026-11-16', desc: 'Streaming — StreamPlus', category: 'subscriptions', amount: 14.99 },
  { id: 't-nov-17', month: '2026-11', date: '2026-11-17', desc: 'GreenMart weekly shop', category: 'groceries', amount: 121.80 },
  { id: 't-nov-18', month: '2026-11', date: '2026-11-18', desc: 'Car insurance — SafeDrive', category: 'transport', amount: 96.40 },
  { id: 't-nov-19', month: '2026-11', date: '2026-11-19', desc: 'Water bill — City Water', category: 'utilities', amount: 48.30 },
  { id: 't-nov-20', month: '2026-11', date: '2026-11-20', desc: 'Bookshop — Lucia', category: 'kids', amount: 22.50 },
  { id: 't-nov-21', month: '2026-11', date: '2026-11-21', desc: 'Restaurant — anniversary dinner', category: 'dining', amount: 86.00 },
  { id: 't-nov-22', month: '2026-11', date: '2026-11-22', desc: 'GreenMart weekly shop', category: 'groceries', amount: 109.25 },
  { id: 't-nov-23', month: '2026-11', date: '2026-11-23', desc: 'Phone — Sofia & Daniel', category: 'utilities', amount: 64.00 },
  { id: 't-nov-24', month: '2026-11', date: '2026-11-24', desc: 'Clothes — Daniel', category: 'shopping', amount: 74.50 },
  { id: 't-nov-25', month: '2026-11', date: '2026-11-25', desc: 'Coffee & pastries', category: 'dining', amount: 18.75 },
  { id: 't-nov-26', month: '2026-11', date: '2026-11-26', desc: 'GreenMart weekly shop', category: 'groceries', amount: 88.90 },
  { id: 't-nov-27', month: '2026-11', date: '2026-11-26', desc: 'Board game night', category: 'fun', amount: 29.99 },

  // ---- October 2026: 21 expenses, $3,192.58 in all ----
  { id: 't-oct-01', month: '2026-10', date: '2026-10-01', desc: 'Rent — Alvarez apartment', category: 'housing', amount: 1650.00 },
  { id: 't-oct-02', month: '2026-10', date: '2026-10-03', desc: 'GreenMart weekly shop', category: 'groceries', amount: 141.20 },
  { id: 't-oct-03', month: '2026-10', date: '2026-10-03', desc: 'Metro cards (2)', category: 'transport', amount: 72.00 },
  { id: 't-oct-04', month: '2026-10', date: '2026-10-05', desc: 'Electric bill — City Power', category: 'utilities', amount: 124.60 },
  { id: 't-oct-05', month: '2026-10', date: '2026-10-06', desc: 'Takeaway — Thai Garden', category: 'dining', amount: 52.40 },
  { id: 't-oct-06', month: '2026-10', date: '2026-10-10', desc: 'GreenMart weekly shop', category: 'groceries', amount: 118.75 },
  { id: 't-oct-07', month: '2026-10', date: '2026-10-11', desc: 'Petrol — Shell', category: 'transport', amount: 61.30 },
  { id: 't-oct-08', month: '2026-10', date: '2026-10-12', desc: 'Cinema — family night', category: 'fun', amount: 34.00 },
  { id: 't-oct-09', month: '2026-10', date: '2026-10-14', desc: 'School supplies — Lucia', category: 'kids', amount: 67.80 },
  { id: 't-oct-10', month: '2026-10', date: '2026-10-15', desc: 'Internet — FiberNet', category: 'utilities', amount: 59.00 },
  { id: 't-oct-11', month: '2026-10', date: '2026-10-16', desc: 'Streaming — StreamPlus', category: 'subscriptions', amount: 14.99 },
  { id: 't-oct-12', month: '2026-10', date: '2026-10-17', desc: 'GreenMart weekly shop', category: 'groceries', amount: 129.90 },
  { id: 't-oct-13', month: '2026-10', date: '2026-10-18', desc: 'Dentist — Daniel', category: 'health', amount: 145.00 },
  { id: 't-oct-14', month: '2026-10', date: '2026-10-19', desc: 'Water bill — City Water', category: 'utilities', amount: 51.20 },
  { id: 't-oct-15', month: '2026-10', date: '2026-10-21', desc: 'Restaurant — family dinner', category: 'dining', amount: 74.50 },
  { id: 't-oct-16', month: '2026-10', date: '2026-10-24', desc: 'GreenMart weekly shop', category: 'groceries', amount: 104.60 },
  { id: 't-oct-17', month: '2026-10', date: '2026-10-25', desc: 'Phone — Sofia & Daniel', category: 'utilities', amount: 64.00 },
  { id: 't-oct-18', month: '2026-10', date: '2026-10-26', desc: 'Clothes — Sofia', category: 'shopping', amount: 89.99 },
  { id: 't-oct-19', month: '2026-10', date: '2026-10-27', desc: 'Coffee & pastries', category: 'dining', amount: 21.40 },
  { id: 't-oct-20', month: '2026-10', date: '2026-10-29', desc: 'GreenMart weekly shop', category: 'groceries', amount: 97.45 },
  { id: 't-oct-21', month: '2026-10', date: '2026-10-30', desc: 'Car wash & parking', category: 'transport', amount: 18.50 },
];

// Recurring bills for the current month. `paid` is the household's own record.
export const BILLS = [
  { id: 'bill-rent', name: 'Rent — Alvarez apartment', amount: 1650.00, dueDay: 1, paid: true },
  { id: 'bill-electric', name: 'Electric — City Power', amount: 118.75, dueDay: 4, paid: true },
  { id: 'bill-lunch', name: 'School lunch — Lucia', amount: 42.00, dueDay: 10, paid: true },
  { id: 'bill-internet', name: 'Internet — FiberNet', amount: 59.00, dueDay: 11, paid: true },
  { id: 'bill-gym', name: 'Gym — CityFit', amount: 35.00, dueDay: 15, paid: true },
  { id: 'bill-streaming', name: 'Streaming — StreamPlus', amount: 14.99, dueDay: 16, paid: true },
  { id: 'bill-insurance', name: 'Car insurance — SafeDrive', amount: 96.40, dueDay: 18, paid: true },
  { id: 'bill-water', name: 'Water — City Water', amount: 48.30, dueDay: 19, paid: true },
  { id: 'bill-phone', name: 'Phone — Sofia & Daniel', amount: 64.00, dueDay: 23, paid: true },
  { id: 'bill-card', name: 'Credit card — November statement', amount: 412.60, dueDay: 28, paid: false },
  { id: 'bill-home-ins', name: 'Home insurance — SafeHome', amount: 88.20, dueDay: 30, paid: false },
];

// Savings goals: what the family is putting money aside for.
export const GOALS = [
  { id: 'goal-emergency', name: 'Emergency fund', target: 8000, saved: 5400, note: 'Six months of essentials, for the unexpected.' },
  { id: 'goal-holiday', name: 'Summer holiday 2027', target: 2400, saved: 1150, note: 'Two weeks by the coast, Lucia’s first train trip.' },
  { id: 'goal-car', name: 'New car deposit', target: 5000, saved: 2300, note: 'Replacing the old hatchback before next winter.' },
];

// The household's recorded monthly spending, June to November 2026, for the trend chart.
export const MONTHLY_TOTALS = [
  { label: 'Jun', value: 3104.15 },
  { label: 'Jul', value: 3287.60 },
  { label: 'Aug', value: 3455.90 },
  { label: 'Sep', value: 3268.45 },
  { label: 'Oct', value: 3192.58 },
  { label: 'Nov', value: 3380.92 },
];
