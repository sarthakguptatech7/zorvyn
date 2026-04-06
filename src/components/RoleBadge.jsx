import React from 'react';

export default function RoleBadge({ role }) {
  const isAdmin = role === 'admin';
  return (
    <span
      className="role-badge"
      style={{
        color: isAdmin ? 'var(--green)' : 'var(--amber)',
        background: isAdmin ? 'var(--green-dim)' : 'var(--amber-dim)',
        border: `1px solid ${isAdmin ? 'var(--green)' : 'var(--amber)'}30`,
      }}
    >
      <span
        className="role-badge-dot"
        style={{ background: isAdmin ? 'var(--green)' : 'var(--amber)' }}
      />
      {isAdmin ? 'Admin' : 'Viewer'}

      <style>{`
        .role-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 20px;
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 500;
        }

        .role-badge-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
        }
      `}</style>
    </span>
  );
}
