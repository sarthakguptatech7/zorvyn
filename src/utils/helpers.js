import { CATEGORY_COLORS } from '../data/mockData';

/**
 * Format amount in Indian Rupee format: ₹1,24,500
 */
export function formatINR(amount) {
  const absAmount = Math.abs(amount);
  const formatted = absAmount.toLocaleString('en-IN', {
    maximumFractionDigits: 0,
    style: 'currency',
    currency: 'INR',
  }).replace('₹', '₹');
  // toLocaleString en-IN with INR already gives ₹ format
  return absAmount.toLocaleString('en-IN', {
    maximumFractionDigits: 0,
    style: 'currency',
    currency: 'INR',
  });
}

/**
 * Format date string to "Apr 06, 2026"
 */
export function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
}

/**
 * Format date string to "Apr 06"
 */
export function formatShortDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', {
    month: 'short',
    day: '2-digit',
  });
}

/**
 * Get "Apr 2026" from a date string
 */
export function getMonthYear(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', {
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Get hex color for a category
 */
export function getCategoryColor(cat) {
  return CATEGORY_COLORS[cat] || '#7A8AA0';
}

/**
 * Calculate savings rate as a formatted string
 */
export function calcSavingsRate(income, expenses) {
  if (income === 0) return '0.0%';
  return ((income - expenses) / income * 100).toFixed(1) + '%';
}

/**
 * Export transactions as CSV and trigger browser download
 */
export function exportToCSV(transactions) {
  const headers = ['ID', 'Date', 'Description', 'Category', 'Type', 'Amount', 'Merchant', 'Note'];
  const rows = transactions.map(t =>
    [t.id, t.date, `"${t.description}"`, t.category, t.type, t.amount, t.merchant, `"${t.note || ''}"`].join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const today = new Date().toISOString().split('T')[0];
  link.href = url;
  link.download = `zorvyn-transactions-${today}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Generate a unique transaction ID
 */
export function generateId() {
  return 'txn_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
