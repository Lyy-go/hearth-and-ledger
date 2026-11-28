// The ledger's working state: the month's data from data.js, plus whatever the
// family changes on the site (new transactions, edited plans, goal money).
// Changes are kept in localStorage when the browser allows it, and in memory
// when it does not, so the site still works either way.

import { CATEGORIES, TRANSACTIONS, GOALS, HOUSEHOLD } from './data.js';

const STORE_KEY = 'hearth-and-ledger-v1';

function loadStored() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveStored(state) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    // Private mode, hosting sandbox, or storage off: the site keeps working
    // in memory for this visit.
  }
}

const stored = loadStored();

export const state = {
  transactions: stored.transactions ?? TRANSACTIONS.map((t) => ({ ...t })),
  planned: stored.planned ?? Object.fromEntries(CATEGORIES.map((c) => [c.id, c.planned])),
  goals: stored.goals ?? GOALS.map((g) => ({ ...g })),
};

export function persist() {
  saveStored({
    transactions: state.transactions,
    planned: state.planned,
    goals: state.goals,
  });
}

export function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id);
}

// Actual spend per category, summed from the transactions — never typed in.
export function actualByCategory() {
  const actual = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of state.transactions) {
    if (actual[t.category] !== undefined) actual[t.category] += t.amount;
  }
  return actual;
}

export function totals() {
  const actual = actualByCategory();
  const spent = Object.values(actual).reduce((a, b) => a + b, 0);
  const planned = Object.values(state.planned).reduce((a, b) => a + b, 0);
  return {
    income: HOUSEHOLD.takeHomePay,
    spent,
    planned,
    left: HOUSEHOLD.takeHomePay - spent,
    saved: actual.savings || 0,
  };
}

export function addTransaction(desc, category, amount, date) {
  const id = 'u' + Date.now().toString(36);
  state.transactions.push({ id, date, desc, category, amount });
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : -1));
  persist();
  return id;
}

export function removeTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  persist();
}

export function setPlanned(categoryId, amount) {
  state.planned[categoryId] = amount;
  persist();
}

export function contributeToGoal(goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (goal) {
    goal.saved = Math.min(goal.target, goal.saved + amount);
    persist();
  }
  return goal;
}

export function addGoal(name, target) {
  const id = 'g' + Date.now().toString(36);
  state.goals.push({ id, name, target, saved: 0, note: 'Added by the family.' });
  persist();
  return id;
}

export function resetMonth() {
  state.transactions = TRANSACTIONS.map((t) => ({ ...t }));
  state.planned = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.planned]));
  state.goals = GOALS.map((g) => ({ ...g }));
  persist();
}
