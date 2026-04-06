import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Sector,
} from 'recharts';
import { formatINR } from '../utils/helpers';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const { category, amount, percentage } = payload[0].payload;
  return (
    <div style={{
      background: '#0a0c12',
      border: '1px solid var(--border)',
      borderRadius: '8px',
      padding: '10px 14px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    }}>
      <div style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: '12px',
        color: payload[0].payload.color,
        marginBottom: '4px',
      }}>
        {category}
      </div>
      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '12px',
        color: 'var(--text-primary)',
      }}>
        {formatINR(amount)} ({percentage}%)
      </div>
    </div>
  );
};

const renderActiveShape = (props) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 8}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    </g>
  );
};

export default function DonutChart({ data }) {
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const total = data.reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="donut-chart-container card" style={{ padding: '20px' }}>
      <h3 className="section-header">Spending by Category</h3>
      <div style={{ width: '100%', height: 240, position: 'relative' }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={95}
              paddingAngle={3}
              dataKey="amount"
              nameKey="category"
              stroke="none"
              activeIndex={activeIndex}
              activeShape={renderActiveShape}
              onMouseEnter={(_, index) => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(-1)}
              isAnimationActive={true}
              animationDuration={1200}
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          pointerEvents: 'none',
        }}>
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '10px',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}>
            Total
          </div>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '16px',
            fontWeight: 500,
            color: 'var(--text-primary)',
          }}>
            {formatINR(total)}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="donut-legend">
        {data.map((entry, i) => (
          <div key={i} className="donut-legend-item">
            <span className="donut-legend-dot" style={{ background: entry.color }} />
            <span className="donut-legend-name">{entry.category}</span>
            <span className="donut-legend-amount mono">{formatINR(entry.amount)}</span>
          </div>
        ))}
      </div>

      <style>{`
        .donut-legend {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 6px 12px;
          margin-top: 12px;
        }

        .donut-legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
        }

        .donut-legend-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .donut-legend-name {
          color: var(--text-secondary);
          font-family: 'Inter', sans-serif;
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .donut-legend-amount {
          color: var(--text-muted);
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
        }
      `}</style>
    </div>
  );
}
