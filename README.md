[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/lyy-go/hearth-and-ledger/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/lyy-go/hearth-and-ledger/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# Hearth & Ledger

A working household budget site for the [make.fun best household budget site bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457):
one fictional family of four, one month (November 2026), and a budget you can
actually use — not a mockup.

## What it shows

- **Dashboard** — take-home pay ($6,850), what is spent, what is left
  ($1,425.94), a donut of where the money went, bills coming up, savings-goal
  progress and the latest transactions.
- **Budget** — 15 categories with planned vs actual bars. Planned amounts are
  editable; change one and every total and the 50/30/20 check update.
- **Transactions** — all 45 November transactions, filterable by category,
  searchable, with a working add form and remove buttons.
- **Goals** — three savings goals with progress bars and working Add $25 / $50 /
  $100 buttons, plus a form to start a new goal.
- **Insights** — five findings computed from the ledger itself: the dining-out
  leak, the steady grocery habit, the savings rate, the needs share of pay.

## Why the numbers agree

Category "actual" amounts are never typed in: they are summed from the
transactions in `app/data.js`, so the dashboard, the budget page and the
transaction list can never disagree. Editing a plan or adding a transaction
updates every page at once (kept in `localStorage` when the browser allows it,
in memory when it does not).

## Layout

- `app/index.html` — page shell, navigation, footer
- `app/main.js` — hash router and control wiring
- `app/views.js` — one renderer per page
- `app/store.js` — ledger state, totals, persistence
- `app/data.js` — the November 2026 ledger: paydays, categories, transactions, goals, bills
- `app/charts.js` — SVG donut and planned-vs-actual bars, drawn from the numbers
- `app/format.js` — money and date formatting
- `app/style.css` — the whole look: cream paper, deep green ink, one amber accent

Static files only, no build step, no network requests. Serve `app/` with any
static server — for example `node serve.ts` — and open http://localhost:8080.
