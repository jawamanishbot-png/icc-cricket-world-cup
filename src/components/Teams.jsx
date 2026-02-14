import { teams } from '../data/teams';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './Teams.css';

function TeamCard({ team }) {
  return (
    <article className="team-card">
      <span className="team-flag">{team.flag}</span>
      <h3 className="team-name">{team.name}</h3>
      <span className="team-group">Group {team.group}</span>
      <span className="team-ranking">#{team.ranking} ICC Ranking</span>
    </article>
  );
}

export default function Teams() {
  const ref = useIntersectionObserver();

  return (
    <section className="section" id="teams">
      <div className="container">
        <div className="fade-in" ref={ref}>
          <h2 className="section-title">🌍 Participating Teams</h2>
          <p className="section-subtitle">10 nations battling for cricket's ultimate prize</p>
        </div>
        <div className="teams-grid">
          {teams.map((t) => (
            <TeamCard key={t.id} team={t} />
          ))}
        </div>
      </div>
    </section>
  );
}