import React, { useState, useMemo } from 'react';
import { Search, Plus, Download, ArrowUp, ArrowDown, ChevronLeft, ChevronRight, X } from 'lucide-react';
import TransactionTable from '../components/TransactionTable';
import TransactionModal from '../components/TransactionModal';
import EmptyState from '../components/EmptyState';
import { useFilteredTransactions } from '../hooks/useFinance';
import { CATEGORIES, MONTHS } from '../data/mockData';
import { exportToCSV } from '../utils/helpers';

export default function Transactions({ transactions, setTransactions, role, showToast }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [type, setType] = useState('All');
  const [month, setMonth] = useState('All');
  const [sortBy, setSortBy] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const rowsPerPage = 15;

  const filters = { search, category, type, month, sortBy, sortDir };
  const filtered = useFilteredTransactions(transactions, filters);

  const totalPages = Math.ceil(filtered.length / rowsPerPage);

  const toggleSort = (key) => {
    if (sortBy === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(key);
      setSortDir('desc');
    }
    setCurrentPage(1);
  };

  const handleSave = (transaction, isEdit) => {
    if (isEdit) {
      setTransactions(prev => prev.map(t => t.id === transaction.id ? transaction : t));
      showToast('Transaction updated successfully', 'success');
    } else {
      setTransactions(prev => [transaction, ...prev]);
      showToast('Transaction added successfully', 'success');
    }
    setModalOpen(false);
    setEditingTransaction(null);
  };

  const handleDelete = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    showToast('Transaction deleted', 'info');
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setModalOpen(true);
  };

  const handleExport = () => {
    exportToCSV(filtered);
    showToast('CSV exported successfully', 'success');
  };

  const startIdx = (currentPage - 1) * rowsPerPage + 1;
  const endIdx = Math.min(currentPage * rowsPerPage, filtered.length);

  return (
    <div className="page-enter" id="page-transactions">
      {/* Controls bar */}
      <div className="txn-controls">
        <div className="txn-controls-top">
          {/* Search */}
          <div className="txn-search-wrapper">
            <Search size={16} className="txn-search-icon" />
            <input
              className="form-input txn-search-input"
              type="text"
              placeholder="Search transactions... (⌘K)"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              id="search-transactions"
            />
            {search && (
              <button
                style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 4 }}
                onClick={() => { setSearch(''); setCurrentPage(1); }}
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="txn-filters-row">
            <select
              className="form-input txn-filter"
              value={category}
              onChange={(e) => { setCategory(e.target.value); setCurrentPage(1); }}
              id="filter-category"
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <select
              className="form-input txn-filter"
              value={type}
              onChange={(e) => { setType(e.target.value); setCurrentPage(1); }}
              id="filter-type"
            >
              <option value="All">All Types</option>
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>

            <select
              className="form-input txn-filter"
              value={month}
              onChange={(e) => { setMonth(e.target.value); setCurrentPage(1); }}
              id="filter-month"
            >
              <option value="All">All Months</option>
              {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
        </div>

        <div className="txn-controls-row txn-controls-bottom">
          {/* Sort buttons */}
          <div className="txn-sort-group">
            <button
              className={`txn-sort-btn ${sortBy === 'date' ? 'active' : ''}`}
              onClick={() => toggleSort('date')}
              id="sort-date"
            >
              Date
              {sortBy === 'date' && (sortDir === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />)}
            </button>
            <button
              className={`txn-sort-btn ${sortBy === 'amount' ? 'active' : ''}`}
              onClick={() => toggleSort('amount')}
              id="sort-amount"
            >
              Amount
              {sortBy === 'amount' && (sortDir === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />)}
            </button>
          </div>

          <div className="txn-controls-actions">
            {role === 'admin' && (
              <>
                <button className="btn-secondary" onClick={handleExport} id="btn-export-csv">
                  <Download size={14} /> Export CSV
                </button>
                <button
                  className="btn-primary"
                  onClick={() => { setEditingTransaction(null); setModalOpen(true); }}
                  id="btn-add-transaction"
                >
                  <Plus size={14} /> Add Transaction
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ padding: '0', marginTop: '16px' }}>
        {filtered.length === 0 ? (
          <EmptyState
            onClear={(search || category !== 'All' || type !== 'All' || month !== 'All') ? () => {
              setSearch('');
              setCategory('All');
              setType('All');
              setMonth('All');
              setCurrentPage(1);
            } : undefined}
          />
        ) : (
          <TransactionTable
            transactions={filtered}
            searchQuery={search}
            role={role}
            onEdit={handleEdit}
            onDelete={handleDelete}
            currentPage={currentPage}
            rowsPerPage={rowsPerPage}
          />
        )}
      </div>

      {/* Pagination */}
      {filtered.length > rowsPerPage && (
        <div className="txn-pagination">
          <span className="txn-pagination-info mono">
            Showing {startIdx}-{endIdx} of {filtered.length}
          </span>
          <div className="txn-pagination-btns">
            <button
              className="btn-secondary"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
              id="btn-prev-page"
            >
              <ChevronLeft size={14} /> Prev
            </button>
            <button
              className="btn-secondary"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
              id="btn-next-page"
            >
              Next <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Modal */}
      <TransactionModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingTransaction(null); }}
        onSave={handleSave}
        editTransaction={editingTransaction}
      />

      <style>{`
        .txn-controls {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .txn-controls-top {
          display: flex;
          gap: 10px;
          align-items: center;
        }

        .txn-filters-row {
          display: flex;
          gap: 10px;
          flex-shrink: 0;
        }

        .txn-controls-row {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          align-items: center;
        }

        .txn-controls-bottom {
          justify-content: space-between;
        }

        .txn-search-wrapper {
          position: relative;
          flex: 1;
          min-width: 200px;
        }

        .txn-search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
        }

        .txn-search-input {
          padding-left: 36px;
        }

        .txn-filter {
          min-width: 130px;
          width: 130px;
        }

        .txn-sort-group {
          display: flex;
          gap: 6px;
        }

        .txn-sort-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          padding: 6px 12px;
          cursor: pointer;
          transition: all 0.15s;
        }

        .txn-sort-btn.active {
          color: var(--accent);
          background: var(--accent-dim);
          border-color: var(--accent);
        }

        .txn-sort-btn:hover {
          color: var(--text-primary);
        }

        .txn-controls-actions {
          display: flex;
          gap: 8px;
        }

        .txn-pagination {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 16px;
          padding: 0 4px;
        }

        .txn-pagination-info {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          color: var(--text-secondary);
        }

        .txn-pagination-btns {
          display: flex;
          gap: 8px;
        }

        .txn-pagination-btns button:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        @media (max-width: 768px) {
          .txn-controls-top {
            flex-direction: column;
          }
          .txn-filters-row {
            width: 100%;
            flex-wrap: wrap;
          }
          .txn-filter {
            min-width: 100px;
            flex: 1;
            width: auto;
          }
          .txn-controls-bottom {
            flex-direction: column;
            align-items: stretch;
          }
          .txn-controls-actions {
            justify-content: stretch;
          }
          .txn-controls-actions .btn-primary,
          .txn-controls-actions .btn-secondary {
            flex: 1;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}
