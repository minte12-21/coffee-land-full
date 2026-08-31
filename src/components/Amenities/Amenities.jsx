import useReveal from '../../hooks/useReveal';
import './Amenities.css';

const AMENITIES = [
  { icon: '📶', title: 'Free Wi-Fi Throughout', text: 'Stay connected in every room, the terrace, and common areas.' },
  { icon: '🥐', title: 'Farm-to-Table Breakfast', text: 'A daily spread using produce and coffee grown on the estate.' },
  { icon: '🚗', title: 'Airport & Town Shuttle', text: 'Complimentary transfers arranged on request.' },
  { icon: '🌱', title: 'Guided Coffee Tours', text: 'Walk the grounds and learn the journey from cherry to cup.' },
  { icon: '🧺', title: 'Laundry Service', text: 'Same-day laundry available for all guests.' },
  { icon: '🕯', title: 'Quiet, Restful Grounds', text: 'Designed for genuine rest, away from the noise of town.' },
];

export default function Amenities() {
  const containerRef = useReveal();

  return (
    <section id="amenities" className="section clh-amenities" ref={containerRef}>
      <div className="section-inner">
        <div className="text-center mx-auto reveal" style={{ maxWidth: 640 }}>
          <p className="eyebrow justify-content-center" style={{ color: 'var(--color-terracotta-soft)' }}>
            Amenities
          </p>
          <h2 className="section-heading" style={{ color: '#fff' }}>Why Stay With Us</h2>
        </div>

        <div className="row g-4 mt-4 justify-content-center">
          {AMENITIES.map((a, i) => (
            <div className="col-12 col-sm-6 col-lg-4" key={a.title}>
              <div className={`clh-amenities__card reveal reveal-delay-${(i % 3) + 1}`}>
                <span className="clh-amenities__icon">{a.icon}</span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
