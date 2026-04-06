import React, { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, Info } from 'lucide-react';

const ICONS = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
};

const COLORS = {
  success: 'var(--green)',
  error: 'var(--red)',
  info: 'var(--blue)',
};

export default function Toast({ message, type = 'success', onClose, duration = 3000 }) {
  const [exiting, setExiting] = useState(false);
  const Icon = ICONS[type] || ICONS.info;
  const color = COLORS[type] || COLORS.info;

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), duration - 300);
    const closeTimer = setTimeout(onClose, duration);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(closeTimer);
    };
  }, [onClose, duration]);

  return (
    <div
      className={`toast-container ${exiting ? 'toast-exit' : ''}`}
      style={{ borderLeft: `3px solid ${color}` }}
      id="toast-notification"
    >
      <div className="toast-content">
        <Icon size={16} style={{ color, flexShrink: 0 }} />
        <span className="toast-message">{message}</span>
      </div>
      <div className="toast-progress" style={{ background: color, animationDuration: `${duration}ms` }} />

      <style>{`
        .toast-container {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 200;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: 14px 18px;
          min-width: 280px;
          max-width: 400px;
          animation: toastIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
          overflow: hidden;
        }

        .toast-exit {
          animation: toastOut 0.3s ease-in forwards;
        }

        .toast-content {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .toast-message {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          color: var(--text-primary);
        }

        .toast-progress {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 2px;
          border-radius: 0 0 0 var(--radius-md);
          animation: shrinkWidth linear forwards;
        }

        @keyframes toastOut {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(120%); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
