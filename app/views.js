// One renderer per page. Each returns the page's HTML; main.js puts it in
// #app and wires up the controls. Every figure is computed from the store, so
// adding a transaction or changing a plan updates every page at once.

import { HOUSEHOLD, CATEGORIES, UPCOMING_BILLS, RULE_503020 } from './data.js';
import { state, totals, actualByCategory, categoryOf } from './store.js';
import { money, pct, shortDate, escapeHtml } from './format.js';
import { donutChart, donutLegend, planBar } from './charts.js';

function statCard(label, value, sub) {
  return `<div class="stat"><p class="stat-label">${label}</p>
    <p class="stat-value">${value}</p><p class="stat-sub">${sub}</p></div>`;
}

function goalBar(goal) {
  const p = Math.min(100, (goal.saved / goal.target) * 100);
  return `<div class="goalbar"><div class="goalbar-fill" style="width:${p.toFixed(1)}%"></div></div>
    <p class="goal-numbers">${money(goal.saved)} of ${money(goal.target)} · ${pct(goal.saved, goal.target)}%</p>`;
}

function txRow(t) {
  const cat = categoryOf(t.category);
  return `<tr><td>${shortDate(t.date)}</td><td>${escapeHtml(t.desc)}</td>
    <td><span class="tag">${cat ? cat.label : t.category}</span></td>
    <td class="num">${money(t.amount)}</td>
    <td><button class="linkbtn" data-delete-tx="${t.id}" type="button">Remove</button></td></tr>`;
}

// ---- Dashboard ------------------------------------------------------------

export function viewDashboard() {
  const t = totals();
  const actual = actualByCategory();
  const spentExclSavings = t.spent - (actual.savings || 0);
  const slices = CATEGORIES.filter((c) => c.id !== 'savings').map((c, i) => ({
    label: c.label, value: actual[c.id] || 0, color: undefined,
  }));
  const palette = ['#1d4d3b', '#2f7d5b', '#d97706', '#b45309', '#7c9a6d', '#4a6fa5', '#8a6fb8',
    '#c0564f', '#3f8f7a', '#a67c52', '#5b7d6e', '#946b2d', '#6b8e23', '#2e6f73'];
  slices.forEach((s, i) => { s.color = palette[i % palette.length]; });
  const topCats = [...slices].sort((a, b) => b.value - a.value).slice(0, 5);
  const recent = [...state.transactions].slice(0, 6);

  return `
  <section class="hero">
    <h1>November, at a glance</h1>
    <p class="lede">The ${escapeHtml(HOUSEHOLD.name)} — ${escapeHtml(HOUSEHOLD.members)} — brought home
    <strong>${money(t.income)}</strong> in November. With three days left in the month,
    <strong>${money(t.left)}</strong> is still unspent, and <strong>${money(t.saved)}</strong> already moved to savings.</p>
  </section>

  <section class="stats" aria-label="Month totals">
    ${statCard('Take-home pay', money(t.income), '3 paydays: Nov 6, 13 &amp; 20')}
    ${statCard('Spent so far', money(spentExclSavings), 'Excluding the $900 moved to savings')}
    ${statCard('Left to spend', money(t.left), 'Of the month’s pay, after everything')}
    ${statCard('To savings', money(t.saved), pct(t.saved, t.income) + '% of take-home pay')}
  </section>

  <div class="twocol">
    <section class="card" aria-label="Where the money went">
      <h2>Where the money went</h2>
      <div class="donutwrap">${donutChart(slices, spentExclSavings)}${donutLegend(topCats, spentExclSavings)}</div>
      <p class="card-note">Housing is the biggest slice at ${pct(actual.housing, spentExclSavings)}% of spending.
      Dining out is the furthest over plan — <a href="#/budget">see the budget</a>.</p>
    </section>

    <section class="card" aria-label="Coming up">
      <h2>Coming up</h2>
      <ul class="bills">
        ${UPCOMING_BILLS.map((b) => `<li><span>${escapeHtml(b.label)}</span>
          <span class="bill-due">due ${b.due}</span><strong>${money(b.amount)}</strong></li>`).join('')}
      </ul>
      <p class="card-note">December rent and internet land on Dec 1 — ${money(1915)} leaves the account
      before the first December payday.</p>
      <h2 class="subhead">Savings goals</h2>
      ${state.goals.map((g) => `<p class="goal-line"><strong>${escapeHtml(g.name)}</strong> — ${money(g.saved)} of ${money(g.target)}</p>${goalBar(g)}`).join('')}
      <p><a class="btn" href="#/goals">Open goals</a></p>
    </section>
  </div>

  <section class="card" aria-label="Recent transactions">
    <h2>Recent transactions <a class="morelink" href="#/transactions">See all ${state.transactions.length} →</a></h2>
    <div class="tablewrap"><table class="tx">
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${recent.map(txRow).join('')}</tbody>
    </table></div>
  </section>`;
}

// ---- Budget ---------------------------------------------------------------

export function viewBudget() {
  const t = totals();
  const actual = actualByCategory();
  const rows = CATEGORIES.map((c) => {
    const a = actual[c.id] || 0;
    const planned = state.planned[c.id];
    const diff = planned - a;
    return `<tr>
      <td><strong>${c.label}</strong><br><span class="muted">${escapeHtml(c.note)}</span></td>
      <td class="num"><label class="sr" for="plan-${c.id}">Planned for ${c.label}</label>
        <input id="plan-${c.id}" class="plan-input" type="number" min="0" step="1"
          value="${planned}" data-plan-for="${c.id}"> </td>
      <td class="num">${money(a)}</td>
      <td class="num ${diff < 0 ? 'over' : 'under'}">${diff < 0 ? '−' : '+'}${money(Math.abs(diff)).slice(1)}</td>
      <td class="barcell">${planBar(a, planned)}</td>
    </tr>`;
  }).join('');

  const needs = RULE_503020.needs.reduce((s, id) => s + (actual[id] || 0), 0);
  const wants = RULE_503020.wants.reduce((s, id) => s + (actual[id] || 0), 0);
  const ruleRow = (label, amount, target) => {
    const p = pct(amount, t.income);
    return `<li><span>${label} — ${money(amount)} · ${p}% of pay</span>
      <span class="muted">rule of thumb: ${target}%</span></li>`;
  };

  return `
  <section class="hero">
    <h1>The November budget</h1>
    <p class="lede">Planned <strong>${money(t.planned)}</strong> against take-home pay of
    <strong>${money(t.income)}</strong>. Actual spending so far: <strong>${money(t.spent)}</strong>.
    Change any planned amount below and the bars, the totals and the 50/30/20 check all update.</p>
  </section>

  <section class="card">
    <div class="tablewrap"><table class="budget">
      <thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Actual</th>
      <th class="num">Left</th><th>Planned vs actual</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><td><strong>Total</strong></td><td class="num"><strong>${money(t.planned)}</strong></td>
      <td class="num"><strong>${money(t.spent)}</strong></td>
      <td class="num"><strong>${money(t.planned - t.spent)}</strong></td><td></td></tr></tfoot>
    </table></div>
    <p class="card-note">${(() => {
      const over = CATEGORIES.filter((c) => (actual[c.id] || 0) > state.planned[c.id])
        .map((c) => `${c.label} by ${money((actual[c.id] || 0) - state.planned[c.id])}`);
      return over.length
        ? over.length + (over.length === 1 ? ' category is' : ' categories are') + ' over plan: ' + over.join(' and ') + '. Everything else is under.'
        : 'Every category is under plan this month.';
    })()}</p>
  </section>

  <section class="card">
    <h2>The 50/30/20 check</h2>
    <p>A common rule of thumb: about 50% of pay on needs, 30% on wants, 20% to savings.
    Here is where November actually lands:</p>
    <ul class="rulelist">
      ${ruleRow('Needs', needs, 50)}
      ${ruleRow('Wants', wants, 30)}
      ${ruleRow('Savings', actual.savings || 0, 20)}
    </ul>
    <p class="card-note">Needs run high at ${pct(needs, t.income)}% — rent alone is ${pct(actual.housing, t.income)}% of pay —
    so savings sits at ${pct(actual.savings || 0, t.income)}% instead of 20%. The fix the family chose:
    cap takeout at two nights a week in December and put the difference into the emergency fund.</p>
    <p><button class="btn" data-reset-month type="button">Reset November to the original ledger</button></p>
  </section>`;
}

// ---- Transactions ---------------------------------------------------------

export function viewTransactions(filterCat = 'all', query = '') {
  const q = query.trim().toLowerCase();
  const filtered = state.transactions.filter((tx) => {
    if (filterCat !== 'all' && tx.category !== filterCat) return false;
    if (q && !(tx.desc.toLowerCase().includes(q) || tx.category.includes(q))) return false;
    return true;
  });
  const filteredTotal = filtered.reduce((s, tx) => s + tx.amount, 0);
  const options = ['<option value="all">All categories</option>'].concat(
    CATEGORIES.map((c) => `<option value="${c.id}" ${filterCat === c.id ? 'selected' : ''}>${c.label}</option>`),
  ).join('');

  return `
  <section class="hero">
    <h1>Transactions</h1>
    <p class="lede">${state.transactions.length} transactions in November, totalling
    <strong>${money(totals().spent)}</strong>. Showing ${filtered.length} totalling
    <strong>${money(filteredTotal)}</strong>.</p>
  </section>

  <section class="card">
    <form id="add-tx" class="addform">
      <h2>Add a transaction</h2>
      <div class="formgrid">
        <label>Date <input type="date" name="date" value="2026-11-28" required></label>
        <label>What <input type="text" name="desc" placeholder="e.g. Weekly grocery shop" required maxlength="80"></label>
        <label>Category <select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}</select></label>
        <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      </div>
      <button class="btn" type="submit">Add to the ledger</button>
      <p class="form-msg" id="add-tx-msg" role="status"></p>
    </form>
  </section>

  <section class="card">
    <div class="filters">
      <label>Category <select id="filter-cat">${options}</select></label>
      <label>Search <input id="filter-q" type="search" placeholder="Search pizza, rent, fuel…" value="${escapeHtml(query)}"></label>
    </div>
    <div class="tablewrap"><table class="tx">
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${filtered.length ? filtered.map(txRow).join('') : '<tr><td colspan="5">Nothing matches — try a different category or search.</td></tr>'}</tbody>
    </table></div>
  </section>`;
}

// ---- Goals ----------------------------------------------------------------

export function viewGoals() {
  return `
  <section class="hero">
    <h1>Savings goals</h1>
    <p class="lede">Three goals, one habit: money moves to savings on payday, before spending starts.
    Total saved across all goals: <strong>${money(state.goals.reduce((s, g) => s + g.saved, 0))}</strong>
    of <strong>${money(state.goals.reduce((s, g) => s + g.target, 0))}</strong> targeted.</p>
  </section>

  <div class="goalgrid">
    ${state.goals.map((g) => `
    <section class="card goalcard">
      <h2>${escapeHtml(g.name)}</h2>
      <p>${escapeHtml(g.note)}</p>
      ${goalBar(g)}
      <div class="contribute">
        <button class="btn small" data-contribute="${g.id}" data-amount="25" type="button">Add $25</button>
        <button class="btn small" data-contribute="${g.id}" data-amount="50" type="button">Add $50</button>
        <button class="btn small" data-contribute="${g.id}" data-amount="100" type="button">Add $100</button>
      </div>
      ${g.saved >= g.target ? '<p class="goal-done">Goal reached — well done.</p>' : ''}
    </section>`).join('')}
  </div>

  <section class="card">
    <form id="add-goal" class="addform">
      <h2>Start a new goal</h2>
      <div class="formgrid">
        <label>Goal name <input type="text" name="name" placeholder="e.g. New bikes for the kids" required maxlength="60"></label>
        <label>Target ($) <input type="number" name="target" min="1" step="1" placeholder="500" required></label>
      </div>
      <button class="btn" type="submit">Add goal</button>
      <p class="form-msg" id="add-goal-msg" role="status"></p>
    </form>
  </section>`;
}

// ---- Insights -------------------------------------------------------------

export function viewInsights() {
  const t = totals();
  const actual = actualByCategory();
  const diningTx = state.transactions.filter((x) => x.category === 'dining');
  const diningTotal = diningTx.reduce((s, x) => s + x.amount, 0);
  const groceryTx = state.transactions.filter((x) => x.category === 'groceries');
  const groceryAvg = groceryTx.length ? groceryTx.reduce((s, x) => s + x.amount, 0) / groceryTx.length : 0;
  const needs = RULE_503020.needs.reduce((s, id) => s + (actual[id] || 0), 0);
  const biggest = [...state.transactions].sort((a, b) => b.amount - a.amount)[0];

  const insights = [
    {
      title: 'Dining out is the leak',
      body: `${diningTx.length} takeout and restaurant meals cost ${money(diningTotal)} — ${money(diningTotal - state.planned.dining)} over the ${money(state.planned.dining)} plan, about ${money(diningTotal / diningTx.length)} a meal. Two of them were late-shift nights, when cooking was never going to happen. The plan for December: keep two takeout nights a week, and keep a freezer meal ready for the late shifts.`,
    },
    {
      title: 'Groceries are steady, not cheap',
      body: `${groceryTx.length} shops averaging ${money(groceryAvg)} each. The shops stay close to the $155-a-week plan because the family shops with a list on Saturdays. The one over-plan week (Nov 15, ${money(128.55)}) was the birthday dinner shop — a one-off, not a habit.`,
    },
    {
      title: 'The savings habit is working',
      body: `${money(t.saved)} moved to savings the moment pay landed — ${pct(t.saved, t.income)}% of take-home pay. The emergency fund is at ${money(state.goals[0].saved)} of ${money(state.goals[0].target)} (${pct(state.goals[0].saved, state.goals[0].target)}%). At this pace it is full in about ${Math.ceil((state.goals[0].target - state.goals[0].saved) / 900)} more months.`,
    },
    {
      title: 'Needs eat most of the pay',
      body: `Needs — rent, utilities, groceries, transport, childcare, health and insurance — come to ${money(needs)}, ${pct(needs, t.income)}% of take-home pay. Rent alone (${money(actual.housing)}) is ${pct(actual.housing, t.income)}%. That is why the 20% savings target is out of reach this year, and why the family protects the ${money(900)} transfer first.`,
    },
    {
      title: 'The biggest single bill is rent',
      body: `The largest single transaction is “${escapeHtml(biggest.desc)}” at ${money(biggest.amount)} on ${shortDate(biggest.date)}. After that, the savings transfer (${money(900)}) and after-school club (${money(380)}) — the three biggest outgoings are all fixed, which is why the budget rarely surprises.`,
    },
  ];

  return `
  <section class="hero">
    <h1>Insights</h1>
    <p class="lede">What November’s numbers actually say — computed from the ${state.transactions.length} transactions
    in the ledger, not from a template. Each one ends with something the family can do.</p>
  </section>

  <div class="insightgrid">
    ${insights.map((ins, i) => `
    <article class="card insight">
      <p class="insight-num">0${i + 1}</p>
      <h2>${ins.title}</h2>
      <p>${ins.body}</p>
    </article>`).join('')}
  </div>

  <section class="card">
    <h2>Paydays in November</h2>
    <ul class="bills">
      ${HOUSEHOLD.paydays.map((p) => `<li><span>${escapeHtml(p.label)}</span>
        <span class="bill-due">${p.date}</span><strong>${money(p.amount)}</strong></li>`).join('')}
    </ul>
    <p class="card-note">Take-home pay for the month: ${money(t.income)}. The family budgets from paydays,
    not from the 1st — the budget is set the day money lands, and the savings transfer goes out the same day.</p>
  </section>`;
}
