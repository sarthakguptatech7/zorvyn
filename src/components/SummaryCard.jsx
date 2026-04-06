import React from 'react';
import { useCountUp } from '../hooks/useFinance';
import { formatINR } from '../utils/helpers';

export default function SummaryCard({ title, value, subtitle, trend, trendDir, icon: Icon, accentColor, delay = 0, isPercentage = false }) {
  const numericValue = typeof value === 'number' ? value : parseFloat(String(value).replace(/[^0-9.-]/g, '')) || 0;
  const target = isPercentage ? Math.round(numericValue * 10) : numericValue;
  const animatedValue = useCountUp(target, 1200);

  const displayValue = isPercentage
    ? `${(animatedValue / 10).toFixed(1)}%`
    : formatINR(animatedValue);

  return (
    <div
      className="summary-card card"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="summary-card-top">
        <span className="summary-card-title">{title}</span>
        <div className="summary-card-icon" style={{ background: accentColor ? `${accentColor}15` : 'var(--accent-dim)' }}>
          <Icon size={16} style={{ color: accentColor || 'var(--accent)' }} />
        </div>
      </div>

      <div className="summary-card-value mono">
        {displayValue}
      </div>

      <div className="summary-card-bottom">
        {trend !== undefined && (
          <span className={`summary-card-trend ${trendDir === 'up' ? 'trend-up' : 'trend-down'}`}>
            {trendDir === 'up' ? '↑' : '↓'} {trend}
          </span>
        )}
        {subtitle && <span className="summary-card-subtitle">{subtitle}</span>}
      </div>

      {/* Radial glow decoration */}
      <div
        className="summary-card-glow"
        style={{
          background: `radial-gradient(circle at center, ${accentColor || 'var(--accent)'}0D 0%, transparent 70%)`,
        }}
      />

      <style>{`
        .summary-card {
          animation: fadeSlideUp 0.4s ease-out backwards;
        }

        .summary-card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 14px;
        }

        .summary-card-title {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .summary-card-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .summary-card-value {
          font-family: 'JetBrains Mono', monospace;
          font-size: 28px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 10px;
          animation: countUp 0.5s ease-out;
        }

        .summary-card-bottom {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .summary-card-trend {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          font-weight: 500;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .trend-up {
          color: var(--green);
          background: var(--green-dim);
        }

        .trend-down {
          color: var(--red);
          background: var(--red-dim);
        }

        .summary-card-subtitle {
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          color: var(--text-muted);
        }

        .summary-card-glow {
          position: absolute;
          top: -40px;
          right: -40px;
          width: 200px;
          height: 200px;
          border-radius: 50%;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}
