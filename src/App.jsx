import { useState, useMemo } from 'react';
import { meetings, meetingsByDay, companies, meetingTypes } from './data/meetings';
import { StatsBar } from './components/StatsBar';
import { MeetingTypeChart } from './components/MeetingTypeChart';
import { TimelineChart } from './components/TimelineChart';
import { TopicCloud } from './components/TopicCloud';
import { FeatureRequests } from './components/FeatureRequests';
import { MeetingList } from './components/MeetingList';
import { MeetingDetail } from './components/MeetingDetail';
import { FilterBar } from './components/FilterBar';
import './App.css';

function App() {
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [activeFilters, setActiveFilters] = useState({
    type: 'all',
    company: 'all',
    search: ''
  });

  const filteredMeetings = useMemo(() => {
    return meetings.filter(m => {
      if (activeFilters.type !== 'all' && m.type !== activeFilters.type) return false;
      if (activeFilters.company !== 'all' && m.company !== activeFilters.company) return false;
      if (activeFilters.search) {
        const q = activeFilters.search.toLowerCase();
        return (
          m.title.toLowerCase().includes(q) ||
          m.company.toLowerCase().includes(q) ||
          m.topics.some(t => t.toLowerCase().includes(q)) ||
          m.summary.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeFilters]);

  const totalParticipants = useMemo(
    () => filteredMeetings.reduce((sum, m) => sum + m.participantCount, 0),
    [filteredMeetings]
  );

  const totalActionItems = useMemo(
    () => filteredMeetings.reduce((sum, m) => sum + m.actionItems.length, 0),
    [filteredMeetings]
  );

  const uniqueCompanies = useMemo(
    () => new Set(filteredMeetings.map(m => m.company)).size,
    [filteredMeetings]
  );

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div>
            <h1 className="header-title">Meeting Dashboard</h1>
            <p className="header-subtitle">March 11 – 13, 2026 &middot; Data from Granola</p>
          </div>
          <div className="header-badge">
            <span className="badge-dot" />
            <span>Live from your calls</span>
          </div>
        </div>
      </header>

      <main className="main">
        <StatsBar
          meetingCount={filteredMeetings.length}
          participantCount={totalParticipants}
          actionItemCount={totalActionItems}
          companyCount={uniqueCompanies}
        />

        <FilterBar
          filters={activeFilters}
          onFilterChange={setActiveFilters}
          types={meetingTypes}
          companies={companies}
        />

        <div className="charts-grid">
          <TimelineChart meetings={filteredMeetings} />
          <MeetingTypeChart meetings={filteredMeetings} />
        </div>

        <TopicCloud meetings={filteredMeetings} />

        <FeatureRequests />

        <MeetingList
          meetings={filteredMeetings}
          onSelect={setSelectedMeeting}
          selectedId={selectedMeeting?.id}
        />

        {selectedMeeting && (
          <MeetingDetail
            meeting={selectedMeeting}
            onClose={() => setSelectedMeeting(null)}
          />
        )}
      </main>
    </div>
  );
}

export default App;
