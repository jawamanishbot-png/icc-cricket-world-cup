import { matches, teamLookup } from '../data/matches';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './Schedule.css';

function MatchCard({ match }) {
  const t1 = teamLookup[match.team1];
  const t2 = teamLookup[match.team2];
  const date = new Date(match.date + 'T' + match.time);
  const dayStr = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

  return (
    <article className="match-card">
      <div className="match-stage">{match.stage}</div>
      <div className="match-teams">
        <div className="match-team">
          <span className="match-flag">{t1.flag}</span>
          <span className="match-code">{match.team1}</span>
        </div>
        <span className="match-vs">vs</span>
        <div className="match-team">
          <span className="match-flag">{t2.flag}</span>
          <span className="match-code">{match.team2}</span>
        </div>
      </div>
      <div className="match-info">
        <span>📅 {dayStr}</span>
        <span>🕐 {match.time} IST</span>
      </div>
      <div className="match-venue">{match.venue}, {match.city}</div>
    </article>
  );
}

export default function Schedule() {
  const ref = useIntersectionObserver();

  return (
    <section className="section" id="schedule">
      <div className="container">
        <div className="fade-in" ref={ref}>
          <h2 className="section-title">📅 Match Schedule</h2>
          <p className="section-subtitle">Upcoming fixtures for the group stage</p>
        </div>
        <div className="schedule-grid">
          {matches.map((m) => (
            <MatchCard key={m.id} match={m} />
          ))}
        </div>
      </div>
    </section>
  );
}