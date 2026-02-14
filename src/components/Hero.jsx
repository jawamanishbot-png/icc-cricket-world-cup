import { useCountdown } from '../hooks/useCountdown';
import './Hero.css';

const TARGET_DATE = '2027-10-15T10:00:00+05:30';

function CountdownBox({ value, label }) {
  return (
    <div className="countdown-box">
      <span className="countdown-value">{String(value).padStart(2, '0')}</span>
      <span className="countdown-label">{label}</span>
    </div>
  );
}

export default function Hero() {
  const { days, hours, minutes, seconds } = useCountdown(TARGET_DATE);

  return (
    <section className="hero" id="hero">
      <div className="hero-bg" />
      <div className="hero-content container">
        <p className="hero-eyebrow">🏏 ICC Men's</p>
        <h1 className="hero-title">
          Cricket World Cup<br />
          <span className="hero-year">2027</span>
        </h1>
        <p className="hero-tagline">
          10 Teams. 6 Venues. 1 Champion.<br />
          The biggest stage in cricket returns to India.
        </p>

        <div className="countdown" aria-label="Countdown to tournament start">
          <CountdownBox value={days} label="Days" />
          <CountdownBox value={hours} label="Hours" />
          <CountdownBox value={minutes} label="Mins" />
          <CountdownBox value={seconds} label="Secs" />
        </div>

        <div className="hero-actions">
          <button className="btn-primary" onClick={() => document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' })}>
            View Schedule
          </button>
          <button className="btn-secondary" onClick={() => document.getElementById('teams')?.scrollIntoView({ behavior: 'smooth' })}>
            Explore Teams
          </button>
        </div>
      </div>

      <div className="hero-scroll-hint" aria-hidden="true">
        <span>↓</span>
      </div>
    </section>
  );
}