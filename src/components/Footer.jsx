import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">🏏 CWC 2027</span>
          <p className="footer-tagline">The pinnacle of One Day International cricket.</p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4>Tournament</h4>
            <a href="#schedule">Schedule</a>
            <a href="#teams">Teams</a>
            <a href="#venues">Venues</a>
            <a href="#standings">Standings</a>
          </div>
          <div className="footer-col">
            <h4>Follow</h4>
            <a href="https://twitter.com/ICC" target="_blank" rel="noopener noreferrer">𝕏 Twitter</a>
            <a href="https://instagram.com/icc" target="_blank" rel="noopener noreferrer">📸 Instagram</a>
            <a href="https://youtube.com/icc" target="_blank" rel="noopener noreferrer">▶️ YouTube</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2027 ICC Cricket World Cup. Fan-made landing page.</p>
        </div>
      </div>
    </footer>
  );
}