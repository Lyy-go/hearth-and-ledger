// Router and wiring. Hash routes: #/ dashboard, #/budget, #/transactions,
// #/goals, #/insights. Renders the page, marks the active nav link, and wires
// every control on the page: planned-amount inputs, the add-transaction and
// add-goal forms, the category filter and search, goal contributions, removing
// a transaction, and resetting the month.

import { state, addTransaction, removeTransaction, setPlanned, contributeToGoal, addGoal, resetMonth } from './store.js';
import { viewDashboard, viewBudget, viewTransactions, viewGoals, viewInsights } from './views.js';

const app = document.getElementById('app');

const ROUTES = {
  '': viewDashboard,
  budget: viewBudget,
  transactions: () => viewTransactions(txFilter.cat, txFilter.q),
  goals: viewGoals,
  insights: viewInsights,
};

const txFilter = { cat: 'all', q: '' };

function currentRoute() {
  return location.hash.replace(/^#\/?/, '').split('?')[0];
}

function render() {
  const route = currentRoute();
  const view = ROUTES[route] ?? viewDashboard;
  app.innerHTML = view();
  for (const link of document.querySelectorAll('.mainnav a')) {
    link.classList.toggle('active', (link.dataset.route || '') === route);
  }
  wirePage(route);
  window.scrollTo(0, 0);
}

function wirePage(route) {
  // Budget: editing a planned amount updates the store and re-renders.
  for (const input of app.querySelectorAll('[data-plan-for]')) {
    input.addEventListener('change', () => {
      const value = Math.max(0, Number(input.value) || 0);
      setPlanned(input.dataset.planFor, value);
      render();
    });
  }

  // Transactions: add form, filter, search, remove buttons.
  const addTx = document.getElementById('add-tx');
  if (addTx) {
    addTx.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(addTx);
      addTransaction(
        String(data.get('desc')).trim(),
        String(data.get('category')),
        Number(data.get('amount')),
        String(data.get('date')),
      );
      document.getElementById('add-tx-msg').textContent = 'Added — the totals and the budget page already include it.';
      addTx.reset();
      addTx.querySelector('[name="date"]').value = '2026-11-28';
      render();
    });
  }
  const filterCat = document.getElementById('filter-cat');
  if (filterCat) {
    filterCat.addEventListener('change', () => {
      txFilter.cat = filterCat.value;
      render();
      document.getElementById('filter-q')?.focus();
    });
  }
  const filterQ = document.getElementById('filter-q');
  if (filterQ) {
    filterQ.addEventListener('input', () => {
      txFilter.q = filterQ.value;
      const pos = filterQ.selectionStart;
      render();
      const again = document.getElementById('filter-q');
      if (again) {
        again.focus();
        again.setSelectionRange(pos, pos);
      }
    });
  }

  // Goals: contribute buttons and the new-goal form.
  for (const button of app.querySelectorAll('[data-contribute]')) {
    button.addEventListener('click', () => {
      contributeToGoal(button.dataset.contribute, Number(button.dataset.amount));
      render();
    });
  }
  const addGoalForm = document.getElementById('add-goal');
  if (addGoalForm) {
    addGoalForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(addGoalForm);
      addGoal(String(data.get('name')).trim(), Number(data.get('target')));
      document.getElementById('add-goal-msg').textContent = 'Goal added — it starts at $0.00.';
      addGoalForm.reset();
      render();
    });
  }

  // Budget: reset the month to the original ledger.
  const reset = app.querySelector('[data-reset-month]');
  if (reset) {
    reset.addEventListener('click', () => {
      resetMonth();
      render();
    });
  }
}

// Removing a transaction works from any page that lists them.
app.addEventListener('click', (event) => {
  const button = event.target.closest('[data-delete-tx]');
  if (!button) return;
  removeTransaction(button.dataset.deleteTx);
  render();
});

window.addEventListener('hashchange', render);
render();
