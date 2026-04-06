import React from 'react';
import { SearchX, BarChart3 } from 'lucide-react';

export default function EmptyState({ type = 'search', title, subtitle, onClear }) {
  if (type === 'chart') {
    return (
      <div className="empty-state">
        <div className="empty-chart-ghost">
          <svg width="120" height="80" viewBox="0 0 120 80" fill="none">
            <rect x="8" y="50" width="12" height="22" rx="3" fill="var(--border-subtle)" />
            <rect x="28" y="35" width="12" height="37" rx="3" fill="var(--border-subtle)" />
            <rect x="48" y="45" width="12" height="27" rx="3" fill="var(--border-subtle)" />
            <rect x="68" y="25" width="12" height="47" rx="3" fill="var(--border-subtle)" />
            <rect x="88" y="40" width="12" height="32" rx="3" fill="var(--border-subtle)" />
            <rect x="108" y="55" width="12" height="17" rx="3" fill="var(--border-subtle)" />
            <line x1="0" y1="72" x2="120" y2="72" stroke="var(--border-subtle)" strokeWidth="1" />
            <path d="M8 48 L28 33 L48 43 L68 23 L88 38 L108 53" stroke="var(--text-muted)" strokeWidth="1.5" fill="none" strokeDasharray="4 3" opacity="0.5" />
          </svg>
        </div>
        <h3 className="empty-title heading">{title || 'No data yet'}</h3>
        <p className="empty-subtitle">{subtitle || 'Add some transactions to see insights'}</p>

        <style>{`
          .empty-state {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 48px 24px;
            text-align: center;
            animation: fadeIn 0.4s ease-out;
          }

          .empty-chart-ghost {
            margin-bottom: 20px;
            opacity: 0.6;
          }

          .empty-icon {
            color: var(--text-muted);
            margin-bottom: 16px;
          }

          .empty-title {
            font-family: 'Syne', sans-serif;
            font-size: 16px;
            color: var(--text-primary);
            margin-bottom: 6px;
          }

          .empty-subtitle {
            font-family: 'Inter', sans-serif;
            font-size: 13px;
            color: var(--text-secondary);
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="empty-state">
      <SearchX size={48} className="empty-icon" />
      <h3 className="empty-title heading">{title || 'No transactions found'}</h3>
      <p className="empty-subtitle" style={{ marginBottom: onClear ? 16 : 0 }}>{subtitle || 'Try adjusting your filters'}</p>
      {onClear && (
        <button className="btn-secondary" onClick={onClear}>
          Clear filters
        </button>
      )}

      <style>{`
        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 48px 24px;
          text-align: center;
          animation: fadeIn 0.4s ease-out;
        }

        .empty-icon {
          color: var(--text-muted);
          margin-bottom: 16px;
        }

        .empty-title {
          font-family: 'Syne', sans-serif;
          font-size: 16px;
          color: var(--text-primary);
          margin-bottom: 6px;
        }

        .empty-subtitle {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
}
