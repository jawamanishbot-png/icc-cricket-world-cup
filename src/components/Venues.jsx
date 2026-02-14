import { venues } from '../data/venues';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './Venues.css';

function VenueCard({ venue }) {
  return (
    <article className="venue-card">
      <div className="venue-image">{venue.image}</div>
      <div className="venue-body">
        <h3 className="venue-name">{venue.name}</h3>
        <p className="venue-city">📍 {venue.city}</p>
        <p className="venue-capacity">👥 Capacity: {venue.capacity}</p>
        <p className="venue-desc">{venue.description}</p>
      </div>
    </article>
  );
}

export default function Venues() {
  const ref = useIntersectionObserver();

  return (
    <section className="section" id="venues">
      <div className="container">
        <div className="fade-in" ref={ref}>
          <h2 className="section-title">🏟️ Venues</h2>
          <p className="section-subtitle">World-class stadiums hosting the tournament across India</p>
        </div>
        <div className="venues-grid">
          {venues.map((v) => (
            <VenueCard key={v.id} venue={v} />
          ))}
        </div>
      </div>
    </section>
  );
}