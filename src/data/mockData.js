export const CATEGORIES = [
  'Food & Dining', 'Transport', 'Entertainment', 'Shopping',
  'Utilities', 'Healthcare', 'Salary', 'Freelance', 'Investment'
];

export const CATEGORY_COLORS = {
  'Food & Dining': '#FF6B9D',
  'Transport': '#4ECDC4',
  'Entertainment': '#45B7D1',
  'Shopping': '#96CEB4',
  'Utilities': '#FECA57',
  'Healthcare': '#C7B3FF',
  'Salary': '#A8FF3E',
  'Freelance': '#54A0FF',
  'Investment': '#FF9F43'
};

export const MONTHS = [
  'Oct 2025', 'Nov 2025', 'Dec 2025',
  'Jan 2026', 'Feb 2026', 'Mar 2026', 'Apr 2026'
];

const pad = (n) => String(n).padStart(2, '0');

export const INITIAL_TRANSACTIONS = [
  // ──── October 2025 ────
  { id: 'txn_001', date: '2025-10-01', description: 'Monthly Salary — October', category: 'Salary', type: 'income', amount: 85000, merchant: 'Employer', note: '' },
  { id: 'txn_002', date: '2025-10-03', description: 'Swiggy — Dinner order', category: 'Food & Dining', type: 'expense', amount: 487, merchant: 'Swiggy', note: '' },
  { id: 'txn_003', date: '2025-10-05', description: 'Ola — Airport ride', category: 'Transport', type: 'expense', amount: 1240, merchant: 'Ola', note: '' },
  { id: 'txn_004', date: '2025-10-07', description: 'BookMyShow — Movie tickets', category: 'Entertainment', type: 'expense', amount: 750, merchant: 'BookMyShow', note: '' },
  { id: 'txn_005', date: '2025-10-10', description: 'Myntra — Jacket purchase', category: 'Shopping', type: 'expense', amount: 3200, merchant: 'Myntra', note: '' },
  { id: 'txn_006', date: '2025-10-12', description: 'BSNL — Broadband bill', category: 'Utilities', type: 'expense', amount: 999, merchant: 'BSNL', note: '' },
  { id: 'txn_007', date: '2025-10-15', description: 'Freelance — Logo design project', category: 'Freelance', type: 'income', amount: 25000, merchant: 'Fiverr', note: '' },
  { id: 'txn_008', date: '2025-10-18', description: 'Zomato — Lunch order', category: 'Food & Dining', type: 'expense', amount: 345, merchant: 'Zomato', note: '' },
  { id: 'txn_009', date: '2025-10-22', description: 'Apollo Pharmacy — Medicines', category: 'Healthcare', type: 'expense', amount: 1560, merchant: 'Apollo Pharmacy', note: '' },

  // ──── November 2025 ────
  { id: 'txn_010', date: '2025-11-01', description: 'Monthly Salary — November', category: 'Salary', type: 'income', amount: 85000, merchant: 'Employer', note: '' },
  { id: 'txn_011', date: '2025-11-03', description: 'Swiggy — Weekend feast', category: 'Food & Dining', type: 'expense', amount: 892, merchant: 'Swiggy', note: '' },
  { id: 'txn_012', date: '2025-11-05', description: 'Uber — Office commute', category: 'Transport', type: 'expense', amount: 420, merchant: 'Uber', note: '' },
  { id: 'txn_013', date: '2025-11-08', description: 'Netflix — Annual subscription', category: 'Entertainment', type: 'expense', amount: 1990, merchant: 'Netflix', note: '' },
  { id: 'txn_014', date: '2025-11-10', description: 'Freelance — Web development', category: 'Freelance', type: 'income', amount: 35000, merchant: 'Upwork', note: '' },
  { id: 'txn_015', date: '2025-11-12', description: 'Decathlon — Running shoes', category: 'Shopping', type: 'expense', amount: 4500, merchant: 'Decathlon', note: '' },
  { id: 'txn_016', date: '2025-11-15', description: 'Electricity bill — November', category: 'Utilities', type: 'expense', amount: 2100, merchant: 'MSEDCL', note: '' },
  { id: 'txn_017', date: '2025-11-18', description: 'Zomato — Team lunch', category: 'Food & Dining', type: 'expense', amount: 1650, merchant: 'Zomato', note: '' },
  { id: 'txn_018', date: '2025-11-22', description: 'Urban Company — AC servicing', category: 'Utilities', type: 'expense', amount: 1200, merchant: 'Urban Company', note: '' },

  // ──── December 2025 ────
  { id: 'txn_019', date: '2025-12-01', description: 'Monthly Salary — December', category: 'Salary', type: 'income', amount: 85000, merchant: 'Employer', note: '' },
  { id: 'txn_020', date: '2025-12-03', description: 'Swiggy — Christmas dinner', category: 'Food & Dining', type: 'expense', amount: 1120, merchant: 'Swiggy', note: '' },
  { id: 'txn_021', date: '2025-12-05', description: 'Rapido — Bike ride', category: 'Transport', type: 'expense', amount: 180, merchant: 'Rapido', note: '' },
  { id: 'txn_022', date: '2025-12-08', description: 'Freelance — UI/UX project', category: 'Freelance', type: 'income', amount: 42000, merchant: 'Direct Client', note: '' },
  { id: 'txn_023', date: '2025-12-10', description: 'Amazon — Electronics sale', category: 'Shopping', type: 'expense', amount: 7800, merchant: 'Amazon', note: '' },
  { id: 'txn_024', date: '2025-12-12', description: 'Jio — Prepaid recharge', category: 'Utilities', type: 'expense', amount: 666, merchant: 'Jio', note: '' },
  { id: 'txn_025', date: '2025-12-15', description: 'BookMyShow — Concert tickets', category: 'Entertainment', type: 'expense', amount: 3500, merchant: 'BookMyShow', note: '' },
  { id: 'txn_026', date: '2025-12-20', description: 'Zomato — New Year prep', category: 'Food & Dining', type: 'expense', amount: 2340, merchant: 'Zomato', note: '' },
  { id: 'txn_027', date: '2025-12-25', description: 'Upstox — Mutual fund returns', category: 'Investment', type: 'income', amount: 18000, merchant: 'Upstox', note: '' },

  // ──── January 2026 ────
  { id: 'txn_028', date: '2026-01-01', description: 'Monthly Salary — January', category: 'Salary', type: 'income', amount: 85000, merchant: 'Employer', note: '' },
  { id: 'txn_029', date: '2026-01-04', description: 'Swiggy — New Year order', category: 'Food & Dining', type: 'expense', amount: 560, merchant: 'Swiggy', note: '' },
  { id: 'txn_030', date: '2026-01-06', description: 'Ola — Mall trip', category: 'Transport', type: 'expense', amount: 350, merchant: 'Ola', note: '' },
  { id: 'txn_031', date: '2026-01-09', description: 'Hotstar — Premium plan', category: 'Entertainment', type: 'expense', amount: 1499, merchant: 'Hotstar', note: '' },
  { id: 'txn_032', date: '2026-01-12', description: 'Freelance — App prototype', category: 'Freelance', type: 'income', amount: 30000, merchant: 'Toptal', note: '' },
  { id: 'txn_033', date: '2026-01-15', description: 'Flipkart — Kitchen appliances', category: 'Shopping', type: 'expense', amount: 5600, merchant: 'Flipkart', note: '' },
  { id: 'txn_034', date: '2026-01-18', description: 'Gas bill — January', category: 'Utilities', type: 'expense', amount: 850, merchant: 'Indane Gas', note: '' },
  { id: 'txn_035', date: '2026-01-20', description: 'Zomato — Birthday dinner', category: 'Food & Dining', type: 'expense', amount: 2800, merchant: 'Zomato', note: '' },
  { id: 'txn_036', date: '2026-01-25', description: 'Apollo Clinic — Health checkup', category: 'Healthcare', type: 'expense', amount: 3500, merchant: 'Apollo Clinic', note: '' },

  // ──── February 2026 ────
  { id: 'txn_037', date: '2026-02-01', description: 'Monthly Salary — February', category: 'Salary', type: 'income', amount: 85000, merchant: 'Employer', note: '' },
  { id: 'txn_038', date: '2026-02-03', description: 'Swiggy — Valentine dinner', category: 'Food & Dining', type: 'expense', amount: 1800, merchant: 'Swiggy', note: '' },
  { id: 'txn_039', date: '2026-02-06', description: 'Metro recharge — Monthly pass', category: 'Transport', type: 'expense', amount: 1500, merchant: 'Delhi Metro', note: '' },
  { id: 'txn_040', date: '2026-02-08', description: 'Freelance — Dashboard design', category: 'Freelance', type: 'income', amount: 38000, merchant: 'Direct Client', note: '' },
  { id: 'txn_041', date: '2026-02-10', description: 'Amazon — Books order', category: 'Shopping', type: 'expense', amount: 1200, merchant: 'Amazon', note: '' },
  { id: 'txn_042', date: '2026-02-14', description: 'BookMyShow — Comedy show', category: 'Entertainment', type: 'expense', amount: 999, merchant: 'BookMyShow', note: '' },
  { id: 'txn_043', date: '2026-02-18', description: 'Electricity bill — February', category: 'Utilities', type: 'expense', amount: 1850, merchant: 'MSEDCL', note: '' },
  { id: 'txn_044', date: '2026-02-22', description: 'Pharmeasy — Supplements', category: 'Healthcare', type: 'expense', amount: 2200, merchant: 'Pharmeasy', note: '' },
  { id: 'txn_045', date: '2026-02-25', description: 'Groww — Dividend income', category: 'Investment', type: 'income', amount: 15000, merchant: 'Groww', note: '' },

  // ──── March 2026 ────
  { id: 'txn_046', date: '2026-03-01', description: 'Monthly Salary — March', category: 'Salary', type: 'income', amount: 85000, merchant: 'Employer', note: '' },
  { id: 'txn_047', date: '2026-03-04', description: 'Zomato — Office party', category: 'Food & Dining', type: 'expense', amount: 3200, merchant: 'Zomato', note: '' },
  { id: 'txn_048', date: '2026-03-06', description: 'Uber — Client meeting', category: 'Transport', type: 'expense', amount: 680, merchant: 'Uber', note: '' },
  { id: 'txn_049', date: '2026-03-09', description: 'Spotify — Annual plan', category: 'Entertainment', type: 'expense', amount: 1188, merchant: 'Spotify', note: '' },
  { id: 'txn_050', date: '2026-03-12', description: 'Freelance — API integration', category: 'Freelance', type: 'income', amount: 28000, merchant: 'Fiverr', note: '' },
  { id: 'txn_051', date: '2026-03-15', description: 'Myntra — Summer collection', category: 'Shopping', type: 'expense', amount: 4200, merchant: 'Myntra', note: '' },
  { id: 'txn_052', date: '2026-03-18', description: 'Water bill — March', category: 'Utilities', type: 'expense', amount: 450, merchant: 'Municipal Corp', note: '' },
  { id: 'txn_053', date: '2026-03-22', description: 'Swiggy — Holi celebration', category: 'Food & Dining', type: 'expense', amount: 1450, merchant: 'Swiggy', note: '' },

  // ──── April 2026 ────
  { id: 'txn_054', date: '2026-04-01', description: 'Monthly Salary — April', category: 'Salary', type: 'income', amount: 85000, merchant: 'Employer', note: '' },
  { id: 'txn_055', date: '2026-04-02', description: 'Freelance — Mobile app screens', category: 'Freelance', type: 'income', amount: 22000, merchant: 'Upwork', note: '' },
  { id: 'txn_056', date: '2026-04-03', description: 'Swiggy — Dinner order', category: 'Food & Dining', type: 'expense', amount: 650, merchant: 'Swiggy', note: '' },
  { id: 'txn_057', date: '2026-04-04', description: 'Ola — Hospital visit', category: 'Transport', type: 'expense', amount: 380, merchant: 'Ola', note: '' },
  { id: 'txn_058', date: '2026-04-05', description: 'Decathlon — Yoga mat', category: 'Shopping', type: 'expense', amount: 1800, merchant: 'Decathlon', note: '' },
  { id: 'txn_059', date: '2026-04-05', description: 'Practo — Dental cleaning', category: 'Healthcare', type: 'expense', amount: 2500, merchant: 'Practo', note: '' },
  { id: 'txn_060', date: '2026-04-06', description: 'Zerodha — Stock profit booked', category: 'Investment', type: 'income', amount: 21000, merchant: 'Zerodha', note: '' },
];
