import React, { useMemo, useState, useEffect } from 'react';
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts';
import { Award, Calendar, Calculator, TrendingUp } from 'lucide-react';
import InsightCard from '../components/InsightCard';
import EmptyState from '../components/EmptyState';
import { useMonthlySummary, useCategoryBreakdown } from '../hooks/useFinance';
import { formatINR } from '../utils/helpers';

const CustomBarTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  const income = payload.find(p => p.dataKey === 'income')?.value || 0;
  const expenses = payload.find(p => p.dataKey === 'expenses')?.value || 0;
  return (
    <div style={{
      background: '#0a0c12',
      border: '1px solid var(--border)',
      borderRadius: '8px',
      padding: '10px 14px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    }}>
      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 12, color: '#7A8AA0', marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#A8FF3E', marginBottom: 2 }}>
        Income: {formatINR(income)}
      </div>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#FF4466', marginBottom: 2 }}>
        Expenses: {formatINR(expenses)}
      </div>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#4E9EFF' }}>
        Savings: {formatINR(income - expenses)}
      </div>
    </div>
  );
};

function CategoryBar({ category, percentage, amount, color, delay }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setWidth(percentage), 100 + delay);
    return () => clearTimeout(timer);
  }, [percentage, delay]);

  return (
    <div className="cat-bar-row">
      <div className="cat-bar-label">
        <span className="cat-bar-dot" style={{ background: color }} />
        <span className="cat-bar-name">{category}</span>
      </div>
      <div className="cat-bar-track">
        <div
          className="cat-bar-fill"
          style={{
            height: '100%',
            borderRadius: '4px',
            background: color,
            width: `${width}%`,
            transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
            transitionDelay: `${delay}ms`
          }}
        />
      </div>
      <span className="cat-bar-pct mono">{percentage.toFixed(1)}%</span>
      <span className="cat-bar-amt mono">{formatINR(amount)}</span>
    </div>
  );
}

export default function Insights({ transactions }) {
  const monthlySummary = useMonthlySummary(transactions);
  const categoryBreakdown = useCategoryBreakdown(transactions, 'expense');

  // Insight 1: Highest spending category
  const topCategory = categoryBreakdown[0] || null;

  // Insight 2: Best savings month
  const bestSavings = useMemo(() => {
    if (monthlySummary.length === 0) return null;
    return monthlySummary.reduce((best, m) =>
      m.savingsRate > (best?.savingsRate || -Infinity) ? m : best, monthlySummary[0]);
  }, [monthlySummary]);

  // Insight 3: Average monthly expense
  const avgMonthlyExpense = useMemo(() => {
    const total = monthlySummary.reduce((a, m) => a + m.expenses, 0);
    return Math.round(total / Math.max(monthlySummary.length, 1));
  }, [monthlySummary]);

  // Insight 4: Income growth
  const incomeGrowth = useMemo(() => {
    if (monthlySummary.length < 2) return 0;
    const first = monthlySummary[0].income;
    const last = monthlySummary[monthlySummary.length - 1].income;
    return first > 0 ? parseFloat(((last - first) / first * 100).toFixed(1)) : 0;
  }, [monthlySummary]);

  if (transactions.length === 0) {
    return (
      <div className="page-enter" id="page-insights">
        <EmptyState type="chart" title="No data yet" subtitle="Add some transactions to see insights" />
      </div>
    );
  }

  return (
    <div className="page-enter" id="page-insights">
      {/* Section 1: Insight cards */}
      <h3 className="section-header" style={{ marginBottom: 16 }}>Spending Intelligence</h3>
      <div className="grid-2" style={{ marginBottom: 28 }}>
        <InsightCard
          title="Highest Spending Category"
          value={topCategory?.category || '—'}
          subtitle={topCategory ? formatINR(topCategory.amount) : '—'}
          icon={Award}
          color={topCategory?.color || '#7A8AA0'}
          extra={topCategory ? (
            <div style={{ marginTop: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>
                <span>% of total</span>
                <span className="mono">{topCategory.percentage.toFixed(1)}%</span>
              </div>
              <div style={{ height: 4, background: 'var(--bg-surface)', borderRadius: 2 }}>
                <div style={{ height: '100%', width: `${topCategory.percentage}%`, background: topCategory.color, borderRadius: 2 }} />
              </div>
            </div>
          ) : null}
        />
        <InsightCard
          title="Best Savings Month"
          value={bestSavings?.month || '—'}
          subtitle={bestSavings ? `${bestSavings.savingsRate}% savings rate` : '—'}
          icon={Calendar}
          color="#4E9EFF"
          extra={bestSavings ? (
            <div style={{ marginTop: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>
                <span>Saved expected</span>
                <span className="mono">{formatINR(bestSavings.savings)}</span>
              </div>
              <div style={{ height: 4, background: 'var(--bg-surface)', borderRadius: 2 }}>
                <div style={{ height: '100%', width: `${bestSavings.savingsRate}%`, background: '#4E9EFF', borderRadius: 2 }} />
              </div>
            </div>
          ) : null}
        />
        <InsightCard
          title="Avg Monthly Expense"
          value={formatINR(avgMonthlyExpense)}
          subtitle="Across all months"
          icon={Calculator}
          color="#B47FFF"
          extra={
            <div style={{ marginTop: 12, fontSize: 12, color: 'var(--text-muted)' }}>
              Total Expenses: <span className="mono" style={{ color: 'var(--text-secondary)' }}>{formatINR(monthlySummary.reduce((a, m) => a + m.expenses, 0))}</span>
            </div>
          }
        />
        <InsightCard
          title="Income Growth"
          value={`${incomeGrowth >= 0 ? '+' : ''}${incomeGrowth}%`}
          subtitle="First → Latest month"
          icon={TrendingUp}
          trend={incomeGrowth >= 0 ? `↑ ${incomeGrowth}%` : `↓ ${Math.abs(incomeGrowth)}%`}
          color={incomeGrowth >= 0 ? '#3EFFA0' : '#FF4466'}
          extra={
            <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text-muted)' }}>
              <span className="mono" style={{ color: 'var(--text-secondary)' }}>{formatINR(monthlySummary[0]?.income || 0)}</span>
              <span>→</span>
              <span className="mono" style={{ color: 'var(--text-secondary)' }}>{formatINR(monthlySummary[monthlySummary.length - 1]?.income || 0)}</span>
            </div>
          }
        />
      </div>

      {/* Section 2: Monthly comparison bar chart */}
      <h3 className="section-header" style={{ marginBottom: 16 }}>Monthly Comparison</h3>
      <div className="card" style={{ padding: 20, marginBottom: 28 }}>
        <div style={{ width: '100%', height: 280 }}>
          <ResponsiveContainer>
            <ComposedChart data={monthlySummary} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#141F30" />
              <XAxis
                dataKey="month"
                tick={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fill: '#7A8AA0' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                yAxisId="income"
                orientation="left"
                tick={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fill: '#3D4F65' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <YAxis
                yAxisId="expense"
                orientation="right"
                domain={[0, 'auto']}
                tick={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fill: '#3D4F65' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomBarTooltip />} />
              <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: 12, fontFamily: "'Inter', sans-serif" }} />
              <Bar yAxisId="expense" dataKey="expenses" name="Expenses" fill="#FF4466" radius={[4, 4, 0, 0]} barSize={24} isAnimationActive={true} animationDuration={1200} />
              <Line yAxisId="income" dataKey="income" name="Income" stroke="#A8FF3E" strokeWidth={2} dot={{ fill: '#A8FF3E', r: 4 }} type="monotone" isAnimationActive={true} animationDuration={1200} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Section 3: Category spending trend */}
      <h3 className="section-header" style={{ marginBottom: 16 }}>Category Spending Breakdown</h3>
      <div className="card" style={{ padding: 20 }}>
        <div className="cat-bars-container">
          {categoryBreakdown.map((cat, i) => (
            <CategoryBar
              key={cat.category}
              category={cat.category}
              percentage={cat.percentage}
              amount={cat.amount}
              color={cat.color}
              delay={i * 100}
            />
          ))}
        </div>
      </div>

      <style>{`
        .cat-bars-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .cat-bar-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .cat-bar-label {
          display: flex;
          align-items: center;
          gap: 8px;
          min-width: 140px;
        }

        .cat-bar-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .cat-bar-name {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: var(--text-secondary);
          white-space: nowrap;
        }

        .cat-bar-track {
          flex: 1;
          height: 8px;
          background: var(--bg-surface);
          border-radius: 4px;
          overflow: hidden;
        }

        .cat-bar-fill {
          height: 100%;
          border-radius: 4px;
          min-width: 2px;
        }

        .cat-bar-pct {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: var(--text-muted);
          min-width: 42px;
          text-align: right;
        }

        .cat-bar-amt {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: var(--text-secondary);
          min-width: 70px;
          text-align: right;
        }

        @media (max-width: 768px) {
          .cat-bar-label {
            min-width: 100px;
          }
          .cat-bar-amt {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
