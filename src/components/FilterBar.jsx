import { Search, X } from 'lucide-react';
import './FilterBar.css';

export function FilterBar({ filters, onFilterChange, types, companies }) {
  const update = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const hasActiveFilters =
    filters.type !== 'all' || filters.company !== 'all' || filters.search !== '';

  return (
    <div className="filter-bar card">
      <div className="filter-row">
        <div className="search-wrapper">
          <Search size={15} className="search-icon" />
          <input
            type="text"
            placeholder="Search meetings, topics, companies..."
            value={filters.search}
            onChange={(e) => update('search', e.target.value)}
            className="search-input"
          />
          {filters.search && (
            <button className="search-clear" onClick={() => update('search', '')}>
              <X size={14} />
            </button>
          )}
        </div>

        <select
          value={filters.type}
          onChange={(e) => update('type', e.target.value)}
          className="filter-select"
        >
          <option value="all">All Types</option>
          {types.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <select
          value={filters.company}
          onChange={(e) => update('company', e.target.value)}
          className="filter-select"
        >
          <option value="all">All Companies</option>
          {companies.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {hasActiveFilters && (
          <button
            className="filter-clear"
            onClick={() => onFilterChange({ type: 'all', company: 'all', search: '' })}
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
