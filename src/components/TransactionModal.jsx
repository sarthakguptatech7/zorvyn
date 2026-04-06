import React, { useState, useEffect, useCallback } from 'react';
import { X } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import { generateId } from '../utils/helpers';

const INITIAL_FORM = {
  description: '',
  amount: '',
  category: 'Food & Dining',
  type: 'expense',
  date: new Date().toISOString().split('T')[0],
  note: '',
};

export default function TransactionModal({ isOpen, onClose, onSave, editTransaction }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editTransaction) {
      setForm({
        description: editTransaction.description,
        amount: String(editTransaction.amount),
        category: editTransaction.category,
        type: editTransaction.type,
        date: editTransaction.date,
        note: editTransaction.note || '',
      });
    } else {
      setForm(INITIAL_FORM);
    }
    setErrors({});
  }, [editTransaction, isOpen]);

  const handleEscape = useCallback((e) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, handleEscape]);

  const validate = () => {
    const errs = {};
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.amount || parseFloat(form.amount) <= 0) errs.amount = 'Amount must be greater than 0';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const transaction = {
      id: editTransaction ? editTransaction.id : generateId(),
      description: form.description.trim(),
      amount: parseFloat(form.amount),
      category: form.category,
      type: form.type,
      date: form.date,
      merchant: form.description.split('—')[0]?.trim() || form.description.split(' ')[0],
      note: form.note,
    };

    onSave(transaction, !!editTransaction);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-card" id="transaction-modal">
        <div className="modal-header">
          <h2 className="modal-title heading">
            {editTransaction ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {/* Description */}
          <div className="modal-field">
            <label className="form-label">Description</label>
            <input
              className="form-input"
              type="text"
              placeholder="e.g. Swiggy — Dinner order"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              id="input-description"
            />
            {errors.description && <span className="form-error">{errors.description}</span>}
          </div>

          {/* Amount */}
          <div className="modal-field">
            <label className="form-label">Amount</label>
            <div className="modal-amount-wrapper">
              <span className="modal-amount-prefix mono">₹</span>
              <input
                className="form-input modal-amount-input"
                type="number"
                placeholder="0"
                min="0"
                step="1"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                id="input-amount"
              />
            </div>
            {errors.amount && <span className="form-error">{errors.amount}</span>}
          </div>

          {/* Category */}
          <div className="modal-field">
            <label className="form-label">Category</label>
            <select
              className="form-input"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              id="input-category"
            >
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Type toggle */}
          <div className="modal-field">
            <label className="form-label">Type</label>
            <div className="modal-type-toggle">
              <button
                type="button"
                className={`modal-type-btn ${form.type === 'expense' ? 'active-expense' : ''}`}
                onClick={() => setForm({ ...form, type: 'expense' })}
              >
                Expense
              </button>
              <button
                type="button"
                className={`modal-type-btn ${form.type === 'income' ? 'active-income' : ''}`}
                onClick={() => setForm({ ...form, type: 'income' })}
              >
                Income
              </button>
            </div>
          </div>

          {/* Date */}
          <div className="modal-field">
            <label className="form-label">Date</label>
            <input
              className="form-input"
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              id="input-date"
            />
          </div>

          {/* Note */}
          <div className="modal-field">
            <label className="form-label">Note (optional)</label>
            <textarea
              className="form-input"
              rows={2}
              placeholder="Additional details..."
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              id="input-note"
            />
          </div>

          <button type="submit" className="modal-submit btn-primary" id="btn-save-transaction">
            Save Transaction
          </button>
        </form>
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(4px);
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.2s ease-out;
        }

        .modal-card {
          background: var(--bg-modal);
          border: 1px solid var(--border);
          border-radius: var(--radius-xl);
          padding: 28px;
          width: 480px;
          max-width: calc(100vw - 32px);
          max-height: calc(100vh - 64px);
          overflow-y: auto;
          animation: modalIn 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }

        .modal-title {
          font-family: 'Syne', sans-serif;
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .modal-close {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 4px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          transition: color 0.15s;
        }

        .modal-close:hover {
          color: var(--text-primary);
        }

        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .modal-field {
          display: flex;
          flex-direction: column;
        }

        .modal-amount-wrapper {
          position: relative;
        }

        .modal-amount-prefix {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          font-size: 14px;
          pointer-events: none;
        }

        .modal-amount-input {
          padding-left: 28px;
        }

        .modal-type-toggle {
          display: flex;
          gap: 8px;
        }

        .modal-type-btn {
          flex: 1;
          padding: 10px;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          background: transparent;
          color: var(--text-secondary);
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.15s;
        }

        .modal-type-btn.active-expense {
          background: var(--red);
          color: #000;
          border-color: var(--red);
          font-weight: 600;
        }

        .modal-type-btn.active-income {
          background: var(--green);
          color: #000;
          border-color: var(--green);
          font-weight: 600;
        }

        .modal-submit {
          width: 100%;
          height: 44px;
          justify-content: center;
          font-size: 14px;
          margin-top: 8px;
        }

        /* date input styling */
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(0.6);
          cursor: pointer;
        }

        /* number input remove arrows */
        input[type="number"]::-webkit-outer-spin-button,
        input[type="number"]::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type="number"] {
          -moz-appearance: textfield;
        }
      `}</style>
    </div>
  );
}
