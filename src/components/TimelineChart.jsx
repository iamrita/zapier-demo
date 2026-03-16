import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import './Charts.css';

const dayLabels = {
  '2026-03-11': 'Tue, Mar 11',
  '2026-03-12': 'Wed, Mar 12',
  '2026-03-13': 'Thu, Mar 13',
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, count, meetings } = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <div className="tooltip-title">{name}</div>
      <div className="tooltip-value">{count} meeting{count !== 1 ? 's' : ''}</div>
      <div className="tooltip-list">
        {meetings.map((m, i) => (
          <div key={i} className="tooltip-item">
            {m.title.length > 35 ? m.title.slice(0, 35) + '...' : m.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export function TimelineChart({ meetings }) {
  const data = useMemo(() => {
    const byDay = {};
    meetings.forEach(m => {
      const day = m.date.split('T')[0];
      if (!byDay[day]) byDay[day] = [];
      byDay[day].push(m);
    });

    return Object.entries(dayLabels).map(([key, name]) => ({
      name,
      count: byDay[key]?.length || 0,
      meetings: byDay[key] || [],
    }));
  }, [meetings]);

  const barColors = ['#3b82f6', '#f54e00', '#a855f7'];

  return (
    <div className="card chart-card">
      <h3 className="card-title">Meetings by Day</h3>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} barSize={48}>
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'rgba(237,236,236,0.6)', fontSize: 12 }}
            />
            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'rgba(237,236,236,0.6)', fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(237,236,236,0.04)' }} />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {data.map((_, i) => (
                <Cell key={i} fill={barColors[i % barColors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
