import { useState, useMemo } from 'react';
import { AlertTriangle, ArrowUpRight, Building2, MessageSquare, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { featureRequests, featureCategories } from '../data/featureRequests';
import { meetings } from '../data/meetings';
import './FeatureRequests.css';

const priorityConfig = {
  high: { label: 'High', color: '#ef4444', bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.25)' },
  medium: { label: 'Medium', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.25)' },
  low: { label: 'Low', color: '#3b82f6', bg: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.25)' },
};

const categoryColors = {
  Automations: '#f54e00',
  Integrations: '#3b82f6',
  'Code Review': '#22c55e',
  'Cloud Agents': '#a855f7',
  Workflow: '#f59e0b',
  Platform: '#06b6d4',
};

function FeatureCard({ fr, isExpanded, onToggle }) {
  const p = priorityConfig[fr.priority];
  const catColor = categoryColors[fr.category] || '#999';
  const sourceMeetings = meetings.filter(m => fr.meetingIds.includes(m.id));

  return (
    <div className={`fr-card ${isExpanded ? 'fr-card--expanded' : ''}`}>
      <button className="fr-card-header" onClick={onToggle}>
        <div className="fr-card-left">
          <span className="fr-priority-dot" style={{ background: p.color }} title={p.label} />
          <div className="fr-card-info">
            <span className="fr-card-title">{fr.title}</span>
            <div className="fr-card-badges">
              <span
                className="fr-category-badge"
                style={{ background: `${catColor}18`, color: catColor, borderColor: `${catColor}30` }}
              >
                {fr.category}
              </span>
              <span className="fr-mentions">
                <MessageSquare size={11} />
                {fr.mentions}x mentioned
              </span>
            </div>
          </div>
        </div>
        <div className="fr-card-right">
          <span className="fr-priority-badge" style={{ background: p.bg, color: p.color, borderColor: p.border }}>
            {p.label}
          </span>
          {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      {isExpanded && (
        <div className="fr-card-body">
          <p className="fr-description">{fr.description}</p>

          <div className="fr-detail-row">
            <Building2 size={13} />
            <span className="fr-detail-label">Requested by:</span>
            <div className="fr-company-chips">
              {fr.companies.map(c => (
                <span key={c} className="fr-company-chip">{c}</span>
              ))}
            </div>
          </div>

          <div className="fr-detail-row">
            <ArrowUpRight size={13} />
            <span className="fr-detail-label">Source meetings:</span>
          </div>
          <div className="fr-source-meetings">
            {sourceMeetings.map(m => (
              <div key={m.id} className="fr-source-meeting">
                <span className="fr-source-title">{m.title}</span>
                <span className="fr-source-company">{m.company}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function FeatureRequests() {
  const [expandedId, setExpandedId] = useState(null);
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');

  const filtered = useMemo(() => {
    return featureRequests.filter(fr => {
      if (filterPriority !== 'all' && fr.priority !== filterPriority) return false;
      if (filterCategory !== 'all' && fr.category !== filterCategory) return false;
      return true;
    });
  }, [filterPriority, filterCategory]);

  const highCount = featureRequests.filter(fr => fr.priority === 'high').length;
  const medCount = featureRequests.filter(fr => fr.priority === 'medium').length;
  const lowCount = featureRequests.filter(fr => fr.priority === 'low').length;
  const uniqueCompanies = new Set(featureRequests.flatMap(fr => fr.companies)).size;

  return (
    <div className="fr-section">
      <div className="fr-header">
        <div>
          <h2 className="fr-section-title">Feature Requests</h2>
          <p className="fr-section-subtitle">Extracted from {featureRequests.length} requests across your calls this week</p>
        </div>
      </div>

      <div className="fr-stats">
        <div className="fr-stat">
          <span className="fr-stat-value" style={{ color: '#ef4444' }}>{highCount}</span>
          <span className="fr-stat-label">High Priority</span>
        </div>
        <div className="fr-stat">
          <span className="fr-stat-value" style={{ color: '#f59e0b' }}>{medCount}</span>
          <span className="fr-stat-label">Medium Priority</span>
        </div>
        <div className="fr-stat">
          <span className="fr-stat-value" style={{ color: '#3b82f6' }}>{lowCount}</span>
          <span className="fr-stat-label">Low Priority</span>
        </div>
        <div className="fr-stat">
          <span className="fr-stat-value" style={{ color: 'var(--fg)' }}>{uniqueCompanies}</span>
          <span className="fr-stat-label">Companies</span>
        </div>
      </div>

      <div className="fr-filters">
        <Filter size={14} className="fr-filter-icon" />
        <select
          value={filterPriority}
          onChange={e => setFilterPriority(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <select
          value={filterCategory}
          onChange={e => setFilterCategory(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Categories</option>
          {featureCategories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <span className="fr-result-count">{filtered.length} request{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      <div className="fr-list">
        {filtered.map(fr => (
          <FeatureCard
            key={fr.id}
            fr={fr}
            isExpanded={expandedId === fr.id}
            onToggle={() => setExpandedId(expandedId === fr.id ? null : fr.id)}
          />
        ))}
        {filtered.length === 0 && (
          <div className="fr-empty">No feature requests match the selected filters.</div>
        )}
      </div>
    </div>
  );
}
