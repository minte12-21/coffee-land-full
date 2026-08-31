import LeafDivider from '../LeafDivider';
import useReveal from '../../hooks/useReveal';
import './OutdoorSeating.css';

const HIGHLIGHTS = [
  { icon: '☕', text: 'Morning coffee service under the shade trees' },
  { icon: '🌤', text: 'Open daily, weather permitting, until sunset' },
  { icon: '🍽', text: 'Full menu available outdoors, same as indoor dining' },
];

export default function OutdoorSeating() {
  const containerRef = useReveal();

  return (
    <section id="outdoor" className="clh-outdoor" ref={containerRef}>
      <div className="clh-outdoor__media reveal">
        <img
          src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1100&q=80"
          alt="Outdoor terrace seating among garden greenery"
          loading="lazy"
        />
      </div>

      <div className="clh-outdoor__content">
        <div className="reveal reveal-delay-1">
          <LeafDivider />
          <p className="eyebrow">Outdoor Seating</p>
          <h2 className="section-heading">Dine on the Garden Terrace</h2>
          <p className="section-sub" style={{ maxWidth: '100%' }}>
            Step outside to our open-air terrace, shaded by coffee trees and cooled
            by the highland breeze. Whether it's breakfast at sunrise or drinks
            after dark, the terrace is where most of our guests choose to spend
            their time.
          </p>

          <ul className="clh-outdoor__list">
            {HIGHLIGHTS.map((h) => (
              <li key={h.text}>
                <span>{h.icon}</span>
                {h.text}
              </li>
            ))}
          </ul>

          <a href="#booking" className="btn-terracotta">Reserve a Terrace Table</a>
        </div>
      </div>
    </section>
  );
}
