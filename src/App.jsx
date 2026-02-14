import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Schedule from './components/Schedule';
import Teams from './components/Teams';
import Venues from './components/Venues';
import StandingsTable from './components/StandingsTable';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Schedule />
      <Teams />
      <Venues />
      <StandingsTable />
      <Footer />
      <ScrollToTop />
    </div>
  );
}