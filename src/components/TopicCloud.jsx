import { useMemo } from 'react';
import './Charts.css';

export function TopicCloud({ meetings }) {
  const topics = useMemo(() => {
    const counts = {};
    meetings.forEach(m => {
      m.topics.forEach(t => {
        counts[t] = (counts[t] || 0) + 1;
      });
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [meetings]);

  return (
    <div className="card chart-card">
      <h3 className="card-title">Topics Discussed</h3>
      <div className="topic-cloud">
        {topics.map(({ name, count }) => (
          <span key={name} className="topic-tag">
            {name}
            {count > 1 && <span className="topic-count">{count}</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
