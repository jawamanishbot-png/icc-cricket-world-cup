import { useState } from 'react';
import { standings } from '../data/standings';
import { teamLookup } from '../data/matches';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './StandingsTable.css';

const GROUPS = ['A', 'B'];

export default function StandingsTable() {
  const [group, setGroup] = useState('A');
  const ref = useIntersectionObserver();

  const rows = standings.filter((s) => s.group === group);

  return (
    <section className="section" id="standings">
      <div className="container">
        <div className="fade-in" ref={ref}>
          <h2 className="section-title">📊 Standings</h2>
          <p className="section-subtitle">Group stage points table</p>
        </div>

        <div className="standings-tabs" role="tablist">
          {GROUPS.map((g) => (
            <button
              key={g}
              role="tab"
              aria-selected={group === g}
              className={`standings-tab ${group === g ? 'active' : ''}`}
              onClick={() => setGroup(g)}
            >
              Group {g}
            </button>
          ))}
        </div>

        <div className="standings-table-wrap">
          <table className="standings-table">
            <thead>
              <tr>
                <th>#</th>
                <th className="th-team">Team</th>
                <th>P</th>
                <th>W</th>
                <th>L</th>
                <th>NR</th>
                <th>Pts</th>
                <th>NRR</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => {
                const t = teamLookup[row.team];
                return (
                  <tr key={row.team} className={i < 2 ? 'qualified' : ''}>
                    <td>{i + 1}</td>
                    <td className="td-team">
                      <span className="td-flag">{t.flag}</span>
                      <span>{t.name}</span>
                    </td>
                    <td>{row.played}</td>
                    <td>{row.won}</td>
                    <td>{row.lost}</td>
                    <td>{row.nr}</td>
                    <td className="td-pts">{row.pts}</td>
                    <td className={parseFloat(row.nrr) >= 0 ? 'nrr-pos' : 'nrr-neg'}>{row.nrr}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}