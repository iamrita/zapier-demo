import { format, parseISO } from 'date-fns';
import { Clock, Users, ChevronRight, Tag } from 'lucide-react';
import './MeetingList.css';

const typeColors = {
  Training: '#3b82f6',
  'Executive Briefing': '#a855f7',
  'Office Hours': '#22c55e',
  'Trial Setup': '#f59e0b',
  Partnership: '#ec4899',
  Internal: '#06b6d4',
  'Reverse Demo': '#84cc16',
  Strategic: '#f54e00',
  Webinar: '#14b8a6',
  'Technical Alignment': '#8b5cf6',
};

export function MeetingList({ meetings, onSelect, selectedId }) {
  const sorted = [...meetings].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="card meeting-list-card">
      <h3 className="card-title">All Meetings ({meetings.length})</h3>
      <div className="meeting-list">
        {sorted.map(m => {
          const dt = parseISO(m.date);
          const isSelected = m.id === selectedId;
          return (
            <button
              key={m.id}
              className={`meeting-row ${isSelected ? 'meeting-row--active' : ''}`}
              onClick={() => onSelect(m)}
            >
              <div className="meeting-row-left">
                <div className="meeting-date-block">
                  <span className="meeting-day">{format(dt, 'EEE')}</span>
                  <span className="meeting-date-num">{format(dt, 'd')}</span>
                </div>
                <div className="meeting-info">
                  <div className="meeting-title-row">
                    <span className="meeting-title">{m.title}</span>
                    <span
                      className="meeting-type-badge"
                      style={{
                        background: `${typeColors[m.type] || '#666'}18`,
                        color: typeColors[m.type] || '#999',
                        borderColor: `${typeColors[m.type] || '#666'}30`,
                      }}
                    >
                      {m.type}
                    </span>
                  </div>
                  <div className="meeting-meta">
                    <span className="meta-item">
                      <Clock size={12} />
                      {format(dt, 'h:mm a')}
                    </span>
                    <span className="meta-item">
                      <Users size={12} />
                      {m.participantCount}
                    </span>
                    <span className="meta-item">
                      <Tag size={12} />
                      {m.company}
                    </span>
                  </div>
                </div>
              </div>
              <ChevronRight size={16} className="meeting-chevron" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
