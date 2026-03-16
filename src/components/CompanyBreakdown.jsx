import { useMemo } from 'react';
import './Charts.css';

const BAR_COLORS = ['#f54e00', '#3b82f6', '#22c55e', '#a855f7', '#f59e0b', '#ec4899', '#06b6d4', '#84cc16', '#ef4444', '#14b8a6', '#8b5cf6', '#f97316'];

export function CompanyBreakdown({ meetings }) {
  const data = useMemo(() => {
    const counts = {};
    meetings.forEach(m => {
      counts[m.company] = (counts[m.company] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [meetings]);

  const max = Math.max(...data.map(d => d.count), 1);

  return (
    <div className="card chart-card">
      <h3 className="card-title">Meetings by Company</h3>
      <div className="company-bars">
        {data.map((item, i) => (
          <div key={item.name} className="company-row">
            <span className="company-name" title={item.name}>{item.name}</span>
            <div className="company-bar-track">
              <div
                className="company-bar-fill"
                style={{
                  width: `${(item.count / max) * 100}%`,
                  background: BAR_COLORS[i % BAR_COLORS.length],
                  minWidth: '36px'
                }}
              >
                <span className="company-bar-label">{item.count}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
