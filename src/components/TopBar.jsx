import React from 'react';
import { Bell } from 'lucide-react';

const PAGE_TITLES = {
  overview: 'Overview',
  transactions: 'Transactions',
  insights: 'Insights',
};

export default function TopBar({ role, setRole, activePage }) {
  const dateStr = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <header className="topbar">
      <h1 className="topbar-title">{PAGE_TITLES[activePage] || 'Overview'}</h1>

      <div className="topbar-right">
        <span className="topbar-date mono">{dateStr}</span>

        <div className="topbar-role-wrapper">
          <span className={`topbar-role-dot ${role === 'admin' ? 'dot-green' : 'dot-amber'}`} />
          <select
            className="form-input topbar-role-select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            id="role-switcher"
          >
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
        </div>

        <button className="topbar-bell" aria-label="Notifications" id="notification-bell">
          <Bell size={18} />
        </button>
      </div>

      <style>{`
        .topbar {
          height: 60px;
          min-height: 60px;
          background: var(--bg-surface);
          border-bottom: 1px solid var(--border-subtle);
          padding: 0 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .topbar-title {
          font-family: 'Syne', sans-serif;
          font-weight: 600;
          font-size: 18px;
          color: var(--text-primary);
        }

        .topbar-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .topbar-date {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          color: var(--text-secondary);
        }

        .topbar-role-wrapper {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .topbar-role-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
        }

        .dot-green { background: var(--green); }
        .dot-amber { background: var(--amber); }

        .topbar-role-select {
          width: auto;
          padding: 6px 28px 6px 12px;
          font-size: 12px;
          min-width: 90px;
        }

        .topbar-bell {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 6px;
          border-radius: var(--radius-sm);
          transition: color 0.15s, background 0.15s;
          display: flex;
          align-items: center;
        }

        .topbar-bell:hover {
          color: var(--text-primary);
          background: var(--bg-card);
        }

        @media (max-width: 768px) {
          .topbar {
            padding: 0 16px;
          }
          .topbar-date {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
