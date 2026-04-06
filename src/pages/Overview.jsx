import React, { useMemo } from 'react';
import { TrendingUp, ArrowDownLeft, ArrowUpRight, PiggyBank } from 'lucide-react';
import SummaryCard from '../components/SummaryCard';
import AreaChartComponent from '../components/AreaChart';
import DonutChart from '../components/DonutChart';
import TransactionTable from '../components/TransactionTable';
import { useMonthlySummary, useCategoryBreakdown } from '../hooks/useFinance';
import { formatINR, calcSavingsRate } from '../utils/helpers';
import { MONTHS } from '../data/mockData';

export default function Overview({ transactions, role, setActivePage }) {
  const monthlySummary = useMonthlySummary(transactions);
  const categoryBreakdown = useCategoryBreakdown(transactions, 'expense');

  const currentMonth = monthlySummary[monthlySummary.length - 1] || { income: 0, expenses: 0 };
  const prevMonth = monthlySummary.length > 1 ? monthlySummary[monthlySummary.length - 2] : null;

  const totalBalance = useMemo(() => {
    return transactions.reduce((acc, t) =>
      t.type === 'income' ? acc + t.amount : acc - t.amount, 0
    );
  }, [transactions]);

  const totalIncome = useMemo(() =>
    transactions.reduce((acc, t) => t.type === 'income' ? acc + t.amount : acc, 0)
  , [transactions]);

  const totalExpenses = useMemo(() =>
    transactions.reduce((acc, t) => t.type === 'expense' ? acc + t.amount : acc, 0)
  , [transactions]);

  // Savings rate
  const savingsRateNum = currentMonth.income > 0
    ? parseFloat(((currentMonth.income - currentMonth.expenses) / currentMonth.income * 100).toFixed(1))
    : 0;
  const savingsColor = savingsRateNum > 30 ? 'var(--green)' : savingsRateNum > 15 ? 'var(--amber)' : 'var(--red)';

  // Trend calculations
  const incomeTrend = prevMonth && prevMonth.income > 0
    ? ((currentMonth.income - prevMonth.income) / prevMonth.income * 100).toFixed(1) + '%'
    : null;
  const expenseTrend = prevMonth && prevMonth.expenses > 0
    ? ((currentMonth.expenses - prevMonth.expenses) / prevMonth.expenses * 100).toFixed(1) + '%'
    : null;

  const recentTransactions = useMemo(() =>
    [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)
  , [transactions]);

  // Quick stats
  const avgExpense = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    return expenses.length > 0 ? Math.round(expenses.reduce((a, t) => a + t.amount, 0) / expenses.length) : 0;
  }, [transactions]);

  const topMerchant = useMemo(() => {
    const map = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      map[t.merchant] = (map[t.merchant] || 0) + t.amount;
    });
    const entries = Object.entries(map).sort((a, b) => b[1] - a[1]);
    return entries.length > 0 ? entries[0] : ['—', 0];
  }, [transactions]);

  return (
    <div className="page-enter" id="page-overview">
      {/* Row 1: Summary cards */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <SummaryCard
          title="Total Balance"
          value={totalBalance}
          subtitle="All time cumulative"
          trend={incomeTrend}
          trendDir="up"
          icon={TrendingUp}
          accentColor="#A8FF3E"
          delay={0}
        />
        <SummaryCard
          title="Monthly Income"
          value={currentMonth.income}
          subtitle={MONTHS[MONTHS.length - 1]}
          trend={incomeTrend}
          trendDir={currentMonth.income >= (prevMonth?.income || 0) ? 'up' : 'down'}
          icon={ArrowDownLeft}
          accentColor="#3EFFA0"
          delay={80}
        />
        <SummaryCard
          title="Monthly Expenses"
          value={currentMonth.expenses}
          subtitle={MONTHS[MONTHS.length - 1]}
          trend={expenseTrend}
          trendDir={currentMonth.expenses <= (prevMonth?.expenses || 0) ? 'up' : 'down'}
          icon={ArrowUpRight}
          accentColor="#FF4466"
          delay={160}
        />
        <SummaryCard
          title="Savings Rate"
          value={savingsRateNum}
          subtitle={`${currentMonth.income > 0 ? calcSavingsRate(currentMonth.income, currentMonth.expenses) : '0.0%'} this month`}
          icon={PiggyBank}
          accentColor={savingsColor}
          delay={240}
          isPercentage={true}
        />
      </div>

      {/* Row 2: Charts */}
      <div className="flex-row" style={{ marginBottom: 24 }}>
        <div style={{ flex: 2 }}>
          <AreaChartComponent data={monthlySummary} />
        </div>
        <div style={{ flex: 1 }}>
          <DonutChart data={categoryBreakdown} />
        </div>
      </div>

      {/* Row 3: Recent transactions + Quick Stats */}
      <div className="flex-row">
        <div style={{ flex: 2 }}>
          <div className="card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 className="section-header" style={{ marginBottom: 0 }}>Recent Transactions</h3>
              <button
                className="btn-secondary"
                onClick={() => setActivePage('transactions')}
                style={{ fontSize: '11px' }}
                id="btn-view-all"
              >
                View all →
              </button>
            </div>
            <TransactionTable
              transactions={recentTransactions}
              role="viewer"
              onEdit={() => {}}
              onDelete={() => {}}
            />
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div className="card" style={{ padding: '20px' }}>
            <h3 className="section-header">Quick Stats</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="quick-stat">
                <span className="quick-stat-label">Total Transactions</span>
                <span className="quick-stat-value mono">{transactions.length}</span>
              </div>
              <div className="quick-stat">
                <span className="quick-stat-label">Avg. Expense</span>
                <span className="quick-stat-value mono">{formatINR(avgExpense)}</span>
              </div>
              <div className="quick-stat">
                <span className="quick-stat-label">Top Merchant</span>
                <span className="quick-stat-value" style={{ fontSize: 13 }}>{topMerchant[0]}</span>
              </div>
              <div className="quick-stat">
                <span className="quick-stat-label">Top Merchant Spend</span>
                <span className="quick-stat-value mono">{formatINR(topMerchant[1])}</span>
              </div>
              <div className="quick-stat">
                <span className="quick-stat-label">Income Sources</span>
                <span className="quick-stat-value mono">
                  {new Set(transactions.filter(t => t.type === 'income').map(t => t.category)).size}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .quick-stat {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
          border-bottom: 1px solid var(--border-subtle);
        }

        .quick-stat:last-child {
          border-bottom: none;
        }

        .quick-stat-label {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: var(--text-secondary);
        }

        .quick-stat-value {
          font-family: 'JetBrains Mono', monospace;
          font-size: 14px;
          color: var(--text-primary);
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}
