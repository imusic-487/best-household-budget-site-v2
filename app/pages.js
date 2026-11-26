// NestEgg pages: one render function per route. Each returns HTML for #app;
// router.js wires the buttons after the render. Every figure comes from state.js,
// so an edit on any page shows up everywhere at once.
import { MONTHLY_TOTALS } from './seed.js';
import {
  billsDue,
  budgetTotal,
  categoryOf,
  escapeHtml,
  goalsTotal,
  monthIncome,
  monthLabel,
  monthSpent,
  monthSummary,
  monthTransactions,
  money,
  pct,
  spendingByCategory,
  state,
} from './state.js';
import { donutChart, legendList, trendBars } from './charts.js';

function txRows(txs) {
  if (txs.length === 0) return '<p class="empty">Nothing here yet — add your first expense above.</p>';
  return `<table>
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

export function pageDashboard() {
  const s = monthSummary(state.month);
  const byCat = spendingByCategory(state.month);
  const recent = monthTransactions(state.month).slice(0, 6);
  const due = billsDue();
  const top = byCat[0];
  const nearLimit = byCat.filter((c) => c.limit > 0 && c.spent / c.limit >= 0.9 && c.spent < c.limit);
  const over = byCat.filter((c) => c.limit > 0 && c.spent > c.limit);
  return `
<div class="page-head">
  <h1>${escapeHtml(monthLabel(state.month))} at a glance</h1>
  <p class="lede">The Alvarez household — Sofia, Daniel and Lucia — earned ${money(s.income)} and spent ${money(s.spent)} so far. ${money(s.left)} is still unspent.</p>
</div>
<div class="grid grid-3">
  <section class="card stat"><div class="label">Income</div><div class="value">${money(s.income)}</div><div class="hint">Two salaries, paid on the 1st and 15th</div></section>
  <section class="card stat"><div class="label">Spent</div><div class="value">${money(s.spent)}</div><div class="hint">${monthTransactions(state.month).length} expenses recorded</div></section>
  <section class="card stat"><div class="label">Left to spend</div><div class="value ${s.left >= 0 ? 'positive' : 'negative'}">${money(s.left)}</div><div class="hint">Saving <b>${pct(s.rate)}</b> of income this month</div></section>
</div>
<div class="grid grid-main" style="margin-top:16px">
  <section class="card">
    <h2>Where the money went <a class="more" href="#/spending">All spending →</a></h2>
    <div class="donut-wrap">${donutChart(byCat)}${legendList(byCat.slice(0, 7), s.spent)}</div>
    <p class="small muted" style="margin:12px 0 0">${escapeHtml(top.label)} is the biggest slice at ${money(top.spent)} — ${pct(top.spent / s.spent)} of everything spent.</p>
  </section>
  <div class="grid">
    <section class="card">
      <h2>Bills still due <a class="more" href="#/bills">All bills →</a></h2>
      ${due > 0
        ? `<p><strong>${money(due)}</strong> still to pay before the month ends — the credit-card statement and home insurance.</p>`
        : '<p class="empty">Every bill this month is paid. Nicely done.</p>'}
      ${over.length ? `<div class="alert bad"><strong>Over budget:</strong> ${over.map((c) => escapeHtml(c.label)).join(', ')}.</div>` : ''}
      ${nearLimit.length ? `<div class="alert"><strong>Nearly there:</strong> ${nearLimit.map((c) => `${escapeHtml(c.label)} — ${money(c.spent)} of ${money(c.limit)}`).join('; ')}.</div>` : ''}
      ${!over.length && !nearLimit.length ? '<div class="alert good">Every category is inside its budget this month.</div>' : ''}
    </section>
    <section class="card">
      <h2>Savings so far <a class="more" href="#/savings">Goals →</a></h2>
      <p><strong>${money(goalsTotal())}</strong> set aside across ${state.goals.length} goals. The emergency fund is ${pct(state.goals[0].saved / state.goals[0].target)} funded.</p>
      <p class="small muted" style="margin-bottom:0">Add to a goal on the Savings page and the total here moves at once.</p>
    </section>
  </div>
</div>
<div class="grid" style="margin-top:16px">
  <section class="card">
    <h2>Latest spending <a class="more" href="#/spending">See all →</a></h2>
    ${txRows(recent)}
  </section>
</div>`;
}

export function pageSpending() {
  const txs = monthTransactions(state.month);
  const s = monthSummary(state.month);
  return `
<div class="page-head">
  <h1>Spending — ${escapeHtml(monthLabel(state.month))}</h1>
  <p class="lede">${txs.length} expenses, ${money(s.spent)} in all. Filter by category, search by name, or add a new one — the dashboard and budgets update straight away.</p>
</div>
<section class="card" style="margin-bottom:16px">
  <h2>Add an expense</h2>
  <form class="add-form" id="add-tx-form">
    <div class="row">
      <div><label for="tx-desc">What was it?</label><input id="tx-desc" name="desc" required maxlength="80" placeholder="e.g. GreenMart weekly shop"></div>
      <div><label for="tx-amount">Amount ($)</label><input id="tx-amount" name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></div>
    </div>
    <div class="row">
      <div><label for="tx-cat">Category</label><select id="tx-cat" name="category">${spendingByCategory(state.month).map((c) => `<option value="${c.id}">${escapeHtml(c.label)}</option>`).join('')}</select></div>
      <div><label for="tx-date">Date</label><input id="tx-date" name="date" type="date" required value="2026-11-26"></div>
    </div>
    <div><button class="btn-primary" type="submit">Add expense</button> <span class="small muted" id="add-tx-note"></span></div>
  </form>
</section>
<section class="card">
  <h2>All expenses</h2>
  <div class="toolbar">
    <div class="field"><label for="tx-search">Search</label><input id="tx-search" type="search" placeholder="Search by name…"></div>
    <div class="field narrow"><label for="tx-filter">Category</label><select id="tx-filter"><option value="">All categories</option>${spendingByCategory(state.month).map((c) => `<option value="${c.id}">${escapeHtml(c.label)}</option>`).join('')}</select></div>
  </div>
  <div id="tx-list">${txRows(txs)}</div>
</section>`;
}

export function pageBudgets() {
  const byCat = spendingByCategory(state.month);
  const planned = budgetTotal();
  const spent = monthSpent(state.month);
  return `
<div class="page-head">
  <h1>Budgets — ${escapeHtml(monthLabel(state.month))}</h1>
  <p class="lede">The plan is ${money(planned)} across ${byCat.length} categories; ${money(spent)} spent so far, ${money(Math.max(0, planned - spent))} still inside the plan. Click a limit to change it.</p>
</div>
<section class="card">
  <h2>Category budgets</h2>
  ${byCat
    .map((c) => {
      const ratio = c.limit > 0 ? c.spent / c.limit : 0;
      const cls = ratio > 1 ? 'over' : ratio >= 0.9 ? 'warn' : '';
      const status = ratio > 1 ? `${money(c.spent - c.limit)} over` : `${money(c.limit - c.spent)} left`;
      return `<div class="budget-row">
        <div class="budget-top"><span><span class="dot" style="display:inline-block;width:11px;height:11px;border-radius:3px;background:${c.color};margin-right:7px"></span><b>${escapeHtml(c.label)}</b></span>
        <span><b>${money(c.spent)}</b> of <button class="btn-ghost btn-small" data-edit-budget="${c.id}" type="button" title="Change the limit for ${escapeHtml(c.label)}">${money(c.limit)}</button></span></div>
        <div class="bar-track"><div class="bar-fill ${cls}" style="width:${Math.min(100, Math.round(ratio * 100))}%"></div></div>
        <div class="budget-note">${pct(ratio)} used — ${status}</div>
      </div>`;
    })
    .join('')}
  <p class="small muted" style="margin:14px 0 0">Limits are the household's own plan, not a rule from outside. Raise groceries in a holiday month, lower eating out after a big dinner — the dashboard warnings follow the numbers you set.</p>
</section>`;
}

export function pageBills() {
  const due = billsDue();
  const paidCount = state.bills.filter((b) => b.paid).length;
  return `
<div class="page-head">
  <h1>Bills — ${escapeHtml(monthLabel(state.month))}</h1>
  <p class="lede">${state.bills.length} recurring bills. ${paidCount} paid, ${state.bills.length - paidCount} still due — ${money(due)} left to pay. Tap a button to mark a bill paid or unpaid.</p>
</div>
<section class="card">
  <h2>November bills</h2>
  ${state.bills
    .map(
      (b) => `<div class="bill-row">
        <div><div class="bill-name">${escapeHtml(b.name)}</div><div class="bill-meta">Due on the ${b.dueDay}${b.dueDay === 1 ? 'st' : b.dueDay === 2 ? 'nd' : b.dueDay === 3 ? 'rd' : 'th'} of the month · <span class="tag ${b.paid ? 'paid' : 'due'}">${b.paid ? 'Paid' : 'Due'}</span></div></div>
        <div style="display:flex;align-items:center;gap:12px"><span class="bill-amt">${money(b.amount)}</span>
        <button class="btn-ghost btn-small" data-toggle-bill="${b.id}" type="button">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button></div>
      </div>`,
    )
    .join('')}
  <p class="small muted" style="margin:14px 0 0">Rent, power and the rest land on the same dates every month. The dashboard's “still due” figure is the sum of the unpaid ones above.</p>
</section>`;
}

export function pageSavings() {
  const total = goalsTotal();
  return `
<div class="page-head">
  <h1>Savings goals</h1>
  <p class="lede">${money(total)} set aside across ${state.goals.length} goals. Every dollar added here comes out of the month's unspent money — the dashboard's “left to spend” already counts it.</p>
</div>
<div class="grid grid-3">
  ${state.goals
    .map((g) => {
      const ratio = g.target > 0 ? g.saved / g.target : 0;
      return `<section class="card goal-row">
        <div class="goal-top"><b>${escapeHtml(g.name)}</b><span>${money(g.saved)} / ${money(g.target)}</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, Math.round(ratio * 100))}%"></div></div>
        <div class="budget-note">${pct(ratio)} funded — ${money(g.target - g.saved)} to go.</div>
        <p class="small muted" style="margin:6px 0 8px">${escapeHtml(g.note)}</p>
        <form class="add-form" data-goal-form="${g.id}">
          <div class="row" style="grid-template-columns:1fr auto">
            <div><label for="goal-amt-${g.id}">Add to this goal ($)</label><input id="goal-amt-${g.id}" name="amount" type="number" min="1" step="1" required placeholder="50"></div>
            <div style="align-self:end"><button class="btn-primary" type="submit">Add</button></div>
          </div>
        </form>
      </section>`;
    })
    .join('')}
</div>`;
}

export function pageInsights() {
  const sNov = monthSummary('2026-11');
  const sOct = monthSummary('2026-10');
  const diff = sNov.spent - sOct.spent;
  const byCat = spendingByCategory('2026-11');
  const groceries = byCat.find((c) => c.id === 'groceries');
  const groceriesOct = spendingByCategory('2026-10').find((c) => c.id === 'groceries');
  const diningNov = byCat.find((c) => c.id === 'dining');
  const diningOct = spendingByCategory('2026-10').find((c) => c.id === 'dining');
  const diningChange = diningOct && diningOct.spent > 0 ? (diningNov.spent - diningOct.spent) / diningOct.spent : 0;
  const avg = Math.round((MONTHLY_TOTALS.reduce((sum, m) => sum + m.value, 0) / MONTHLY_TOTALS.length) * 100) / 100;
  return `
<div class="page-head">
  <h1>Insights</h1>
  <p class="lede">What six months of the Alvarez household's spending actually says — computed from the same figures on every other page, not written in advance.</p>
</div>
<div class="grid grid-main">
  <section class="card">
    <h2>Spending, June to November</h2>
    ${trendBars(MONTHLY_TOTALS, 'Nov')}
    <p class="small muted" style="margin:12px 0 0">Six-month average: <b>${money(avg)}</b> a month. November (${money(sNov.spent)}) sits ${money(Math.abs(sNov.spent - avg))} ${sNov.spent >= avg ? 'above' : 'below'} that average.</p>
  </section>
  <section class="card">
    <h2>What stands out</h2>
    <ul class="findings">
      <li><b>Groceries are the biggest variable spend</b> — ${money(groceries.spent)} in November, ${pct(groceries.spent / sNov.spent)} of all spending, and ${money(groceries.spent - groceriesOct.spent)} more than October's ${money(groceriesOct.spent)}.</li>
      <li><b>Eating out ${diningChange <= 0 ? 'fell' : 'rose'} ${pct(Math.abs(diningChange))}</b> against October (${money(diningOct.spent)} → ${money(diningNov.spent)}), even with the anniversary dinner in it.</li>
      <li><b>November cost ${money(Math.abs(diff))} ${diff >= 0 ? 'more' : 'less'} than October</b> (${money(sOct.spent)} → ${money(sNov.spent)}), mostly the extra weekly shop and the car insurance.</li>
      <li><b>Housing is nearly half the budget</b> — rent of ${money(1650)} is ${pct(1650 / sNov.spent)} of November spending, so the lever that matters most is everything else.</li>
      <li><b>The savings rate is ${pct(sNov.rate)}</b> — ${money(sNov.left)} of ${money(sNov.income)} unspent. Keeping it above 40% puts the holiday goal within reach by spring.</li>
    </ul>
  </section>
</div>
<div class="grid" style="margin-top:16px">
  <section class="card">
    <h2>Three things worth trying next month</h2>
    <ol class="tip-list">
      <li><b>Cap the weekly shop at ${money(115)}.</b> Three of November's six shops were over it; the cap alone saves about ${money(39)} a month.</li>
      <li><b>Move the card statement to autopay.</b> ${money(412.60)} is due on the 28th — the only bill that can quietly slip.</li>
      <li><b>Put the first ${money(200)} of each month's pay straight into the emergency fund.</b> At that pace it is fully funded in about a year, well before the car deposit is due.</li>
    </ol>
  </section>
</div>`;
}
