import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { CATEGORY_COLORS, MONTHS } from '../data/mockData';
import { getMonthYear } from '../utils/helpers';

/**
 * Animates a number from 0 to targetValue over duration ms
 */
export function useCountUp(targetValue, duration = 1200) {
  const [currentValue, setCurrentValue] = useState(0);
  const frameRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    if (targetValue === 0) {
      setCurrentValue(0);
      return;
    }

    startTimeRef.current = null;
    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrentValue(Math.round(eased * targetValue));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [targetValue, duration]);

  return currentValue;
}

/**
 * Filter, search, sort transactions
 */
export function useFilteredTransactions(transactions, filters) {
  return useMemo(() => {
    let result = [...transactions];

    // Search
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(t =>
        t.description.toLowerCase().includes(q) ||
        t.merchant.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (filters.category && filters.category !== 'All') {
      result = result.filter(t => t.category === filters.category);
    }

    // Type filter
    if (filters.type && filters.type !== 'All') {
      result = result.filter(t => t.type === filters.type.toLowerCase());
    }

    // Month filter
    if (filters.month && filters.month !== 'All') {
      result = result.filter(t => {
        const my = getMonthYear(t.date);
        return my === filters.month;
      });
    }

    // Sort
    const sortKey = filters.sortBy || 'date';
    const sortDir = filters.sortDir || 'desc';
    result.sort((a, b) => {
      let valA, valB;
      if (sortKey === 'date') {
        valA = new Date(a.date);
        valB = new Date(b.date);
      } else if (sortKey === 'amount') {
        valA = a.amount;
        valB = b.amount;
      } else {
        valA = a[sortKey];
        valB = b[sortKey];
      }
      if (valA < valB) return sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [transactions, filters]);
}

/**
 * Monthly summary for charts
 */
export function useMonthlySummary(transactions) {
  return useMemo(() => {
    const monthMap = {};
    MONTHS.forEach(m => {
      monthMap[m] = { month: m, income: 0, expenses: 0, savings: 0, savingsRate: 0 };
    });

    transactions.forEach(t => {
      const my = getMonthYear(t.date);
      if (monthMap[my]) {
        if (t.type === 'income') {
          monthMap[my].income += t.amount;
        } else {
          monthMap[my].expenses += t.amount;
        }
      }
    });

    return MONTHS.map(m => {
      const entry = monthMap[m];
      entry.savings = entry.income - entry.expenses;
      entry.savingsRate = entry.income > 0
        ? parseFloat(((entry.income - entry.expenses) / entry.income * 100).toFixed(1))
        : 0;
      return entry;
    });
  }, [transactions]);
}

/**
 * Category breakdown for donut chart and insights
 */
export function useCategoryBreakdown(transactions, type = 'expense') {
  return useMemo(() => {
    const catMap = {};
    let total = 0;

    transactions.forEach(t => {
      if (t.type === type) {
        if (!catMap[t.category]) catMap[t.category] = 0;
        catMap[t.category] += t.amount;
        total += t.amount;
      }
    });

    return Object.entries(catMap)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: total > 0 ? parseFloat((amount / total * 100).toFixed(1)) : 0,
        color: CATEGORY_COLORS[category] || '#7A8AA0',
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [transactions, type]);
}
