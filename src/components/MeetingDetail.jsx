import { format, parseISO } from 'date-fns';
import { X, Calendar, Users, Building2, CheckSquare, MessageSquare, Tag } from 'lucide-react';
import './MeetingDetail.css';

export function MeetingDetail({ meeting, onClose }) {
  const dt = parseISO(meeting.date);

  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-panel" onClick={(e) => e.stopPropagation()}>
        <div className="detail-header">
          <h2 className="detail-title">{meeting.title}</h2>
          <button className="detail-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="detail-meta-grid">
          <div className="detail-meta-item">
            <Calendar size={14} />
            <span>{format(dt, 'EEEE, MMMM d, yyyy · h:mm a')}</span>
          </div>
          <div className="detail-meta-item">
            <Building2 size={14} />
            <span>{meeting.company}</span>
          </div>
          <div className="detail-meta-item">
            <Tag size={14} />
            <span>{meeting.type}</span>
          </div>
          <div className="detail-meta-item">
            <Users size={14} />
            <span>{meeting.participantCount} participants</span>
          </div>
        </div>

        <div className="detail-section">
          <h3 className="detail-section-title">
            <MessageSquare size={14} />
            Summary
          </h3>
          <p className="detail-summary">{meeting.summary}</p>
        </div>

        <div className="detail-section">
          <h3 className="detail-section-title">
            <Users size={14} />
            Key Participants
          </h3>
          <div className="detail-participants">
            {meeting.keyParticipants.map((p) => (
              <span key={p} className="participant-chip">{p}</span>
            ))}
          </div>
        </div>

        <div className="detail-section">
          <h3 className="detail-section-title">
            <Tag size={14} />
            Topics
          </h3>
          <div className="detail-topics">
            {meeting.topics.map((t) => (
              <span key={t} className="topic-chip">{t}</span>
            ))}
          </div>
        </div>

        {meeting.actionItems.length > 0 && (
          <div className="detail-section">
            <h3 className="detail-section-title">
              <CheckSquare size={14} />
              Action Items ({meeting.actionItems.length})
            </h3>
            <ul className="detail-actions">
              {meeting.actionItems.map((item, i) => (
                <li key={i} className="action-item">
                  <span className="action-bullet" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
