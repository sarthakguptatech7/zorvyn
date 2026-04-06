import React, { useState, useRef, useEffect } from 'react';
import { Search, Pencil, Trash2, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { formatShortDate, formatINR, getCategoryColor } from '../utils/helpers';

function highlightMatch(text, query) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark>{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

export default function TransactionTable({
  transactions,
  searchQuery = '',
  role = 'admin',
  onEdit,
  onDelete,
  currentPage = 1,
  rowsPerPage = 15,
}) {
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const handleDeleteConfirm = (id) => {
    setDeletingId(id);
    setConfirmDeleteId(null);
    setTimeout(() => {
      onDelete(id);
      setDeletingId(null);
    }, 300);
  };

  const startIdx = (currentPage - 1) * rowsPerPage;
  const visibleTransactions = transactions.slice(startIdx, startIdx + rowsPerPage);

  return (
    <div className="txn-table-wrapper">
      <table className="txn-table" id="transactions-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th className="hide-mobile">Category</th>
            <th className="hide-mobile">Type</th>
            <th style={{ textAlign: 'right' }}>Amount</th>
            {role === 'admin' && <th style={{ textAlign: 'right' }} className="hide-mobile">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {visibleTransactions.map((t, i) => {
            const catColor = getCategoryColor(t.category);
            const isDeleting = deletingId === t.id;
            return (
              <tr
                key={t.id}
                className={`txn-row ${isDeleting ? 'txn-row-deleting' : ''} row-${t.type}`}
                style={{
                  animationDelay: `${i * 30}ms`,
                  borderLeft: `2px solid transparent`,
                }}
              >
                <td className="txn-date mono">{formatShortDate(t.date)}</td>
                <td className="txn-desc">
                  <div className="txn-desc-inner">
                    <span
                      className="txn-merchant-icon"
                      style={{ background: `${catColor}25`, color: catColor }}
                    >
                      {t.merchant.charAt(0)}
                    </span>
                    <span>{highlightMatch(t.description, searchQuery)}</span>
                  </div>
                </td>
                <td className="hide-mobile">
                  <span
                    className="category-badge"
                    style={{
                      background: `${catColor}25`,
                      color: catColor,
                    }}
                  >
                    {t.category}
                  </span>
                </td>
                <td className="hide-mobile">
                  <span
                    className="type-badge"
                    style={{ color: t.type === 'income' ? 'var(--green)' : 'var(--red)' }}
                  >
                    {t.type === 'income' ? 'INCOME' : 'EXPENSE'}
                  </span>
                </td>
                <td
                  className="txn-amount mono"
                  style={{
                    textAlign: 'right',
                    color: t.type === 'income' ? 'var(--green)' : 'var(--red)',
                  }}
                >
                  {t.type === 'income' ? '+' : '-'}{formatINR(t.amount)}
                </td>
                {role === 'admin' && (
                  <td style={{ textAlign: 'right' }} className="hide-mobile">
                    <div className="txn-actions">
                      {confirmDeleteId === t.id ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '11px', color: 'var(--red)', fontFamily: "'Inter', sans-serif" }}>Confirm?</span>
                          <button
                            className="txn-action-btn"
                            style={{ color: 'var(--green)', background: 'var(--green-dim)' }}
                            onClick={() => handleDeleteConfirm(t.id)}
                            aria-label="Confirm delete"
                          >
                            ✓
                          </button>
                          <button
                            className="txn-action-btn"
                            style={{ color: 'var(--text-muted)', background: 'var(--bg-surface)' }}
                            onClick={() => setConfirmDeleteId(null)}
                            aria-label="Cancel delete"
                          >
                            ×
                          </button>
                        </div>
                      ) : (
                        <>
                          <button
                            className="txn-action-btn"
                            onClick={() => onEdit(t)}
                            aria-label="Edit transaction"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            className="txn-action-btn txn-action-delete"
                            onClick={() => setConfirmDeleteId(t.id)}
                            aria-label="Delete transaction"
                          >
                            <Trash2 size={14} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>

      <style>{`
        .txn-table-wrapper {
          overflow-x: auto;
        }

        .txn-table {
          width: 100%;
          border-collapse: collapse;
        }

        .txn-table thead tr {
          background: var(--bg-surface);
        }

        .txn-table th {
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          padding: 10px 16px;
          text-align: left;
          font-weight: 500;
          white-space: nowrap;
        }

        .txn-row {
          border-bottom: 1px solid var(--border-subtle);
          transition: background 0.15s, border-left-color 0.15s;
          animation: fadeSlideUp 0.3s ease-out both;
        }

        .txn-row:hover {
          background: var(--bg-card-hover);
        }

        .txn-row.row-income:hover {
          border-left-color: var(--green);
        }

        .txn-row.row-expense:hover {
          border-left-color: var(--red);
        }

        .txn-row-deleting {
          animation: fadeOut 0.3s ease-out forwards !important;
        }

        .category-badge {
          display: inline-block;
          padding: 4px 8px;
          border-radius: 4px;
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 500;
          transition: transform 0.15s, opacity 0.15s;
        }

        .category-badge:hover {
          transform: scale(1.05);
          opacity: 0.85;
        }

        .type-badge {
          display: inline-block;
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.04em;
        }

        .txn-table td {
          padding: 12px 16px;
          vertical-align: middle;
        }

        .txn-date {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          color: var(--text-secondary);
          white-space: nowrap;
        }

        .txn-desc {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: var(--text-primary);
        }

        .txn-desc-inner {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .txn-merchant-icon {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 600;
          font-family: 'Syne', sans-serif;
          flex-shrink: 0;
        }

        .txn-amount {
          font-family: 'JetBrains Mono', monospace;
          font-size: 14px;
          font-weight: 500;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }

        .txn-actions {
          display: flex;
          align-items: center;
          gap: 4px;
          justify-content: flex-end;
        }

        .txn-action-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 4px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          transition: color 0.15s, background 0.15s;
        }

        .txn-action-btn:hover {
          color: var(--accent);
          background: var(--accent-dim);
        }

        .txn-action-delete:hover {
          color: var(--red);
          background: var(--red-dim);
        }

        @media (max-width: 768px) {
          .hide-mobile {
            display: none;
          }
          .txn-table td,
          .txn-table th {
            padding: 10px 8px;
          }
        }
      `}</style>
    </div>
  );
}
