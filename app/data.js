// The Rivera household ledger for November 2026. One fictional family of four,
// one month, every figure used by the site. Category "actual" amounts are never
// typed in by hand: they are summed from the transactions below, so the budget
// page, the dashboard and the transaction list can never disagree.

export const HOUSEHOLD = {
  name: 'Rivera household',
  members: '2 adults, 2 kids',
  month: 'November 2026',
  takeHomePay: 6850,
  paydays: [
    { label: 'Payday — Ana (nurse, part-time)', date: 'Nov 6', amount: 2380 },
    { label: 'Payday — Marco (electrician)', date: 'Nov 13', amount: 3120 },
    { label: 'Payday — Marco (overtime week)', date: 'Nov 20', amount: 1350 },
  ],
};

// Planned spending for the month, set at the start of November.
export const CATEGORIES = [
  { id: 'housing', label: 'Housing', planned: 1850, note: 'Rent, due the 1st' },
  { id: 'utilities', label: 'Utilities', planned: 240, note: 'Electric, water, internet' },
  { id: 'groceries', label: 'Groceries', planned: 620, note: 'Weekly shop, about $155 a week' },
  { id: 'dining', label: 'Dining out', planned: 280, note: 'Takeout + two family meals out' },
  { id: 'transport', label: 'Transport', planned: 310, note: 'Fuel, bus passes, parking' },
  { id: 'childcare', label: 'Childcare & school', planned: 450, note: 'After-school club + school lunches' },
  { id: 'health', label: 'Health', planned: 180, note: 'Pharmacy, dentist, vitamins' },
  { id: 'insurance', label: 'Insurance', planned: 265, note: 'Car + home, monthly' },
  { id: 'subscriptions', label: 'Subscriptions', planned: 64, note: 'Streaming, music, cloud, gym' },
  { id: 'clothing', label: 'Clothing', planned: 120, note: 'Kids grow fast — shoes this month' },
  { id: 'home', label: 'Home & garden', planned: 150, note: 'Small repairs, plants' },
  { id: 'entertainment', label: 'Entertainment', planned: 140, note: 'Movie night, games, one concert' },
  { id: 'personal', label: 'Personal', planned: 110, note: 'Haircuts, toiletries' },
  { id: 'savings', label: 'Savings transfer', planned: 900, note: 'Moved to savings on payday' },
  { id: 'misc', label: 'Everything else', planned: 90, note: 'Gifts, stationery, the unexpected' },
];

// Every real transaction of the month so far (Nov 1–27). Amounts in dollars.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'November rent', category: 'housing', amount: 1850.00 },
  { id: 't02', date: '2026-11-02', desc: 'Weekly grocery shop — Market Fresh', category: 'groceries', amount: 86.40 },
  { id: 't03', date: '2026-11-02', desc: 'Electric bill — City Power', category: 'utilities', amount: 128.40 },
  { id: 't04', date: '2026-11-03', desc: 'School lunch money — Sofia & Leo', category: 'childcare', amount: 64.50 },
  { id: 't05', date: '2026-11-03', desc: 'Takeout pizza night', category: 'dining', amount: 42.80 },
  { id: 't06', date: '2026-11-04', desc: 'Fuel — Shell, Marco’s van', category: 'transport', amount: 52.30 },
  { id: 't07', date: '2026-11-05', desc: 'Pharmacy — Leo’s inhaler refill', category: 'health', amount: 28.90 },
  { id: 't08', date: '2026-11-06', desc: 'Savings transfer — payday', category: 'savings', amount: 900.00 },
  { id: 't09', date: '2026-11-06', desc: 'Internet — Fiber 200', category: 'utilities', amount: 65.00 },
  { id: 't10', date: '2026-11-07', desc: 'Weekly grocery shop — Market Fresh', category: 'groceries', amount: 112.75 },
  { id: 't11', date: '2026-11-07', desc: 'Movie night — tickets + popcorn', category: 'entertainment', amount: 34.00 },
  { id: 't12', date: '2026-11-08', desc: 'Sunday lunch out — Trattoria Verde', category: 'dining', amount: 58.20 },
  { id: 't13', date: '2026-11-09', desc: 'After-school club — November', category: 'childcare', amount: 380.00 },
  { id: 't14', date: '2026-11-10', desc: 'Car insurance — monthly', category: 'insurance', amount: 142.00 },
  { id: 't15', date: '2026-11-10', desc: 'Streaming — Family plan', category: 'subscriptions', amount: 15.49 },
  { id: 't16', date: '2026-11-11', desc: 'Weekly grocery shop — Market Fresh', category: 'groceries', amount: 94.20 },
  { id: 't17', date: '2026-11-11', desc: 'Kids’ shoes — Sofia outgrew hers', category: 'clothing', amount: 58.00 },
  { id: 't18', date: '2026-11-12', desc: 'Takeout — Thai, late work night', category: 'dining', amount: 36.50 },
  { id: 't19', date: '2026-11-13', desc: 'Home insurance — monthly', category: 'insurance', amount: 123.00 },
  { id: 't20', date: '2026-11-14', desc: 'Fuel — Shell, Marco’s van', category: 'transport', amount: 48.75 },
  { id: 't21', date: '2026-11-14', desc: 'Dentist copay — Ana checkup', category: 'health', amount: 75.00 },
  { id: 't22', date: '2026-11-15', desc: 'Weekly grocery shop — Market Fresh', category: 'groceries', amount: 128.55 },
  { id: 't23', date: '2026-11-15', desc: 'Gym — family membership', category: 'subscriptions', amount: 34.00 },
  { id: 't24', date: '2026-11-16', desc: 'Birthday gift — Grandma Rosa', category: 'misc', amount: 35.00 },
  { id: 't25', date: '2026-11-17', desc: 'Bus passes — monthly, both adults', category: 'transport', amount: 98.00 },
  { id: 't26', date: '2026-11-18', desc: 'Weekly grocery shop — Market Fresh', category: 'groceries', amount: 76.30 },
  { id: 't27', date: '2026-11-18', desc: 'Takeout — burgers after practice', category: 'dining', amount: 24.90 },
  { id: 't28', date: '2026-11-19', desc: 'Water bill — City Water', category: 'utilities', amount: 46.20 },
  { id: 't29', date: '2026-11-20', desc: 'Board game — family game night', category: 'entertainment', amount: 28.99 },
  { id: 't30', date: '2026-11-21', desc: 'Haircuts — Marco & Leo', category: 'personal', amount: 32.00 },
  { id: 't31', date: '2026-11-21', desc: 'Weekly grocery shop — Market Fresh', category: 'groceries', amount: 58.90 },
  { id: 't32', date: '2026-11-22', desc: 'Dinner out — Marco’s birthday', category: 'dining', amount: 67.40 },
  { id: 't33', date: '2026-11-23', desc: 'Music streaming', category: 'subscriptions', amount: 10.99 },
  { id: 't34', date: '2026-11-23', desc: 'Light bulbs + tools — hardware store', category: 'home', amount: 38.20 },
  { id: 't35', date: '2026-11-24', desc: 'Weekly grocery shop — Market Fresh', category: 'groceries', amount: 71.45 },
  { id: 't36', date: '2026-11-24', desc: 'Vitamins + cold medicine', category: 'health', amount: 18.40 },
  { id: 't37', date: '2026-11-25', desc: 'Takeout — sushi, Ana’s late shift', category: 'dining', amount: 31.75 },
  { id: 't38', date: '2026-11-25', desc: 'Parking — hospital garage', category: 'transport', amount: 24.00 },
  { id: 't39', date: '2026-11-26', desc: 'Concert tickets — school fundraiser', category: 'entertainment', amount: 45.00 },
  { id: 't40', date: '2026-11-26', desc: 'Winter jacket — Leo', category: 'clothing', amount: 42.50 },
  { id: 't41', date: '2026-11-26', desc: 'Potted herbs — kitchen window', category: 'home', amount: 26.75 },
  { id: 't42', date: '2026-11-27', desc: 'Toiletries — drugstore run', category: 'personal', amount: 24.60 },
  { id: 't43', date: '2026-11-27', desc: 'Takeout — tacos, Friday treat', category: 'dining', amount: 48.60 },
  { id: 't44', date: '2026-11-27', desc: 'Cloud storage — family photos', category: 'subscriptions', amount: 2.99 },
  { id: 't45', date: '2026-11-27', desc: 'Stationery — school project', category: 'misc', amount: 12.40 },
];

// Savings goals. "saved" grows when the family adds money on the Goals page.
export const GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 12000, saved: 7450, note: 'Six months of essentials, for the month nobody plans for.' },
  { id: 'g2', name: 'Summer road trip', target: 2400, saved: 1680, note: 'Two weeks down the coast in July — gas, campsites, ice cream.' },
  { id: 'g3', name: 'New washing machine', target: 850, saved: 520, note: 'The old one leaks. Replacing beats repairing at this point.' },
];

// Bills still to come before the month ends.
export const UPCOMING_BILLS = [
  { label: 'Internet — Fiber 200', due: 'Dec 1', amount: 65.00 },
  { label: 'December rent', due: 'Dec 1', amount: 1850.00 },
  { label: 'Electric — estimated', due: 'Dec 3', amount: 130.00 },
  { label: 'Car insurance', due: 'Dec 10', amount: 142.00 },
];

// The 50/30/20 rule of thumb, in the family's own words.
export const RULE_503020 = {
  needs: ['housing', 'utilities', 'groceries', 'transport', 'childcare', 'health', 'insurance'],
  wants: ['dining', 'subscriptions', 'clothing', 'home', 'entertainment', 'personal', 'misc'],
  savings: ['savings'],
};
