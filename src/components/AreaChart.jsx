import React from 'react';
import {
  AreaChart as RechartsAreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { formatINR } from '../utils/helpers';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={{
      background: '#0a0c12',
      border: '1px solid var(--border)',
      borderRadius: '8px',
      padding: '10px 14px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    }}>
      <div style={{
        fontFamily: "'Syne', sans-serif",
        fontSize: '12px',
        color: 'var(--text-secondary)',
        marginBottom: '6px',
      }}>
        {label}
      </div>
      {payload.map((entry, i) => (
        <div key={i} style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '12px',
          color: entry.color,
          marginBottom: '2px',
        }}>
          {entry.name}: {formatINR(entry.value)}
        </div>
      ))}
    </div>
  );
};

export default function AreaChartComponent({ data }) {
  return (
    <div className="area-chart-container card" style={{ padding: '20px' }}>
      <h3 className="section-header">Monthly Overview</h3>
      <div style={{ width: '100%', height: 240 }}>
        <ResponsiveContainer>
          <RechartsAreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#A8FF3E" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#A8FF3E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="var(--border-subtle)"
            />
            <XAxis
              dataKey="month"
              tick={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fill: '#7A8AA0' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fill: '#3D4F65' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="savings"
              name="Net Savings"
              stroke="#A8FF3E"
              strokeWidth={3}
              fill="url(#balanceGradient)"
              dot={false}
              activeDot={{ r: 5, stroke: '#A8FF3E', strokeWidth: 2, fill: '#07090F' }}
              isAnimationActive={true}
              animationDuration={1200}
            />
          </RechartsAreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
