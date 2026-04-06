import React, { useState, useCallback, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Toast from './components/Toast';
import Overview from './pages/Overview';
import Transactions from './pages/Transactions';
import Insights from './pages/Insights';
import { INITIAL_TRANSACTIONS } from './data/mockData';
import { X } from 'lucide-react';

const PAGE_TITLES = {
  overview: 'Zorvyn — Overview',
  transactions: 'Zorvyn — Transactions',
  insights: 'Zorvyn — Insights',
};

export default function App() {
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [activePage, setActivePage] = useState('overview');
  const [role, setRole] = useState('admin');
  const [toast, setToast] = useState(null);
  const [viewerBannerDismissed, setViewerBannerDismissed] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setInitialLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  // Update browser tab title on page change
  useEffect(() => {
    document.title = PAGE_TITLES[activePage] || 'Zorvyn — Financial Dashboard';
  }, [activePage]);

  // Reset viewer banner on role change
  useEffect(() => {
    if (role === 'viewer') {
      setViewerBannerDismissed(false);
    }
  }, [role]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, key: Date.now() });
  }, []);

  const handleSetActivePage = useCallback((page) => {
    setActivePage(page);
  }, []);

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={handleSetActivePage} />
      <div className="app-main-wrapper">
        <TopBar role={role} setRole={setRole} activePage={activePage} />

        {/* Viewer mode banner */}
        {role === 'viewer' && !viewerBannerDismissed && (
          <div className="viewer-banner">
            <span>You are in Viewer mode — read-only access</span>
            <button onClick={() => setViewerBannerDismissed(true)} aria-label="Dismiss banner">
              <X size={14} />
            </button>
          </div>
        )}

        <main className="app-main-content">
          {initialLoading ? (
            <div className="skeleton-container" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div className="skeleton-row" style={{ display: 'flex', gap: 24 }}>
                <div className="skeleton-box" style={{ flex: 1, height: 120, borderRadius: 16 }} />
                <div className="skeleton-box" style={{ flex: 1, height: 120, borderRadius: 16 }} />
                <div className="skeleton-box" style={{ flex: 1, height: 120, borderRadius: 16 }} />
                <div className="skeleton-box hide-mobile" style={{ flex: 1, height: 120, borderRadius: 16 }} />
              </div>
              <div className="skeleton-row" style={{ display: 'flex', gap: 24, flex: 1 }}>
                <div className="skeleton-box" style={{ flex: 2, height: 400, borderRadius: 16 }} />
                <div className="skeleton-box hide-mobile" style={{ flex: 1, height: 400, borderRadius: 16 }} />
              </div>
            </div>
          ) : (
            <div key={activePage} style={{ animation: 'fadeSlideUp 0.35s ease-out both', height: '100%' }}>
              {activePage === 'overview' && (
                <Overview
                  transactions={transactions}
                  role={role}
                  setActivePage={handleSetActivePage}
                />
              )}
              {activePage === 'transactions' && (
                <Transactions
                  transactions={transactions}
                  setTransactions={setTransactions}
                  role={role}
                  showToast={showToast}
                />
              )}
              {activePage === 'insights' && (
                <Insights transactions={transactions} />
              )}
            </div>
          )}
        </main>
      </div>

      {toast && (
        <Toast
          key={toast.key}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
