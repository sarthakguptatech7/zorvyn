import React from 'react';

export default function InsightCard({ title, value, subtitle, icon: Icon, trend, color, extra }) {
  return (
    <div className="insight-card card" style={{ borderLeft: `3px solid ${color}` }}>
      <div className="insight-card-header">
        <div className="insight-card-icon" style={{ background: `${color}20`, color }}>
          <Icon size={18} />
        </div>
        {trend && (
          <span className="insight-card-trend" style={{ color }}>
            {trend}
          </span>
        )}
      </div>
      <div className="insight-card-title">{title}</div>
      <div className="insight-card-value heading">{value}</div>
      {subtitle && <div className="insight-card-subtitle">{subtitle}</div>}
      {extra && <div className="insight-card-extra">{extra}</div>}

      <style>{`
        .insight-card {
          padding: 22px;
          transition: border-color 0.2s, transform 0.2s;
        }

        .insight-card:hover {
          border-color: inherit;
        }

        .insight-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }

        .insight-card-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .insight-card-trend {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          font-weight: 500;
        }

        .insight-card-title {
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin-bottom: 4px;
        }

        .insight-card-value {
          font-family: 'Syne', sans-serif;
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .insight-card-subtitle {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
}
