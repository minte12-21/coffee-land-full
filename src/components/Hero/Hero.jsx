import './Hero.css';
import logoImg from '../../../images/favicon-trimmed.png';
import { Link } from 'react-router-dom';


export default function Hero() {
  return (
    <section id="home" className="clh-hero">
      <div className="clh-hero__overlay" />
      <div className="clh-hero__content">
        <p className="clh-hero__eyebrow">Bonga · Ethiopia's Coffeelands</p>
          <img src={logoImg} alt="Logo" style={{ height: '250px', width: '300px', display: 'block', margin: '0 auto 1.5rem' }} />
        <h1 className="clh-hero__title">Coffee Land Hotel</h1>
        <p className="clh-hero__tagline">
          Boutique rooms and garden terrace dining, set among the hills where coffee was born.
        </p>
        <div className="clh-hero__actions">
          <Link to="/menu" className="btn-terracotta">Menu</Link>
          <a href="#booking" className="btn-outline-cream">Book Your Stay</a>
        </div>
      </div>
      {/* <a href="#rooms" className="clh-hero__scroll" aria-label="Scroll to explore">
        <span />
      </a> */}
    </section>
  );
}
