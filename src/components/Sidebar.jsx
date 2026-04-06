import React from 'react';
import { LayoutDashboard, ArrowLeftRight, Sparkles } from 'lucide-react';

const navItems = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { key: 'insights', label: 'Insights', icon: Sparkles },
];

export default function Sidebar({ activePage, setActivePage, collapsed }) {
  return (
    <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <span className="sidebar-logo-text">ZORVYN</span>
        {!collapsed && <span className="sidebar-logo-sub">Financial OS</span>}
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.key;
          return (
            <div
              key={item.key}
              className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setActivePage(item.key)}
              role="button"
              tabIndex={0}
              id={`nav-${item.key}`}
            >
              {isActive && <span className="sidebar-nav-dot" />}
              <Icon size={18} />
              {!collapsed && <span className="sidebar-nav-label">{item.label}</span>}
            </div>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="sidebar-bottom">
        <div className="sidebar-live">
          <span className="sidebar-live-dot" />
          {!collapsed && <span className="sidebar-live-text">Live</span>}
        </div>
        {!collapsed && <span className="sidebar-version">v1.0.0</span>}
      </div>

      <style>{`
        .sidebar {
          width: 220px;
          min-width: 220px;
          height: 100vh;
          background: var(--bg-surface);
          border-right: 1px solid var(--border-subtle);
          display: flex;
          flex-direction: column;
          position: relative;
          animation: slideInLeft 0.4s ease-out;
          z-index: 50;
          transition: width 0.3s, min-width 0.3s;
        }

        .sidebar-collapsed {
          width: 56px;
          min-width: 56px;
        }

        .sidebar-logo {
          padding: 32px 20px 0 20px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .sidebar-collapsed .sidebar-logo {
          padding: 32px 0 0 0;
          align-items: center;
        }

        .sidebar-logo-text {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 18px;
          color: var(--accent);
          letter-spacing: 0.12em;
        }

        .sidebar-collapsed .sidebar-logo-text {
          font-size: 14px;
          letter-spacing: 0;
        }

        .sidebar-logo-sub {
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          color: var(--text-muted);
        }

        .sidebar-nav {
          margin-top: 40px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 0 10px;
        }

        .sidebar-collapsed .sidebar-nav {
          padding: 0 6px;
          align-items: center;
        }

        .sidebar-nav-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          border-radius: var(--radius-md);
          cursor: pointer;
          color: var(--text-secondary);
          font-family: 'Syne', sans-serif;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.2s ease;
          position: relative;
          user-select: none;
        }

        .sidebar-collapsed .sidebar-nav-item {
          padding: 10px;
          justify-content: center;
        }

        .sidebar-nav-item:hover {
          background: var(--bg-card);
          color: var(--text-primary);
        }

        .sidebar-nav-item.active {
          background: var(--accent-dim);
          color: var(--accent);
          border-left: 2px solid var(--accent);
        }

        .sidebar-nav-dot {
          position: absolute;
          left: 6px;
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: var(--accent);
        }

        .sidebar-collapsed .sidebar-nav-dot {
          left: 4px;
        }

        .sidebar-nav-label {
          white-space: nowrap;
        }

        .sidebar-bottom {
          position: absolute;
          bottom: 24px;
          left: 0;
          right: 0;
          padding: 0 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .sidebar-collapsed .sidebar-bottom {
          padding: 0;
          align-items: center;
        }

        .sidebar-live {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .sidebar-live-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--green);
          animation: pulse 2s ease-in-out infinite;
        }

        .sidebar-live-text {
          font-size: 11px;
          color: var(--accent);
          font-family: 'Inter', sans-serif;
        }

        .sidebar-version {
          font-size: 11px;
          color: var(--text-muted);
          font-family: 'JetBrains Mono', monospace;
        }

        /* Mobile bottom nav */
        @media (max-width: 768px) {
          .sidebar {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            top: auto;
            width: 100% !important;
            min-width: 100% !important;
            height: 60px;
            flex-direction: row;
            border-right: none;
            border-top: 1px solid var(--border-subtle);
            z-index: 100;
          }

          .sidebar-logo,
          .sidebar-bottom {
            display: none;
          }

          .sidebar-nav {
            flex-direction: row;
            margin-top: 0;
            width: 100%;
            justify-content: space-around;
            padding: 0;
            align-items: center;
            height: 100%;
          }

          .sidebar-nav-item {
            flex-direction: column;
            gap: 2px;
            font-size: 10px;
            padding: 8px 16px;
          }

          .sidebar-nav-item.active {
            border-left: none;
            border-top: 2px solid var(--accent);
          }

          .sidebar-nav-dot {
            display: none;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .sidebar {
            width: 56px;
            min-width: 56px;
          }
          .sidebar .sidebar-logo {
            padding: 32px 0 0 0;
            align-items: center;
          }
          .sidebar .sidebar-logo-text {
            font-size: 14px;
            letter-spacing: 0;
          }
          .sidebar .sidebar-logo-sub,
          .sidebar .sidebar-nav-label,
          .sidebar .sidebar-live-text,
          .sidebar .sidebar-version {
            display: none;
          }
          .sidebar .sidebar-nav {
            padding: 0 6px;
            align-items: center;
          }
          .sidebar .sidebar-nav-item {
            padding: 10px;
            justify-content: center;
          }
          .sidebar .sidebar-bottom {
            padding: 0;
            align-items: center;
          }
          .sidebar .sidebar-nav-dot {
            left: 4px;
          }
        }
      `}</style>
    </aside>
  );
}
