import { Calendar, Users, CheckCircle, Building2 } from 'lucide-react';
import './StatsBar.css';

const statConfig = [
  { key: 'meetings', icon: Calendar, label: 'Meetings', color: '#f54e00' },
  { key: 'participants', icon: Users, label: 'Total Participants', color: '#3b82f6' },
  { key: 'actions', icon: CheckCircle, label: 'Action Items', color: '#22c55e' },
  { key: 'companies', icon: Building2, label: 'Companies', color: '#a855f7' },
];

export function StatsBar({ meetingCount, participantCount, actionItemCount, companyCount }) {
  const values = {
    meetings: meetingCount,
    participants: participantCount,
    actions: actionItemCount,
    companies: companyCount,
  };

  return (
    <div className="stats-bar">
      {statConfig.map(({ key, icon: Icon, label, color }) => (
        <div key={key} className="stat-card card">
          <div className="stat-icon" style={{ background: `${color}18`, color }}>
            <Icon size={18} />
          </div>
          <div className="stat-value">{values[key]}</div>
          <div className="stat-label">{label}</div>
        </div>
      ))}
    </div>
  );
}
