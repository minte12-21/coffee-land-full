import LeafDivider from '../LeafDivider';
import useReveal from '../../hooks/useReveal';
import './About.css';
import img from '../../../images/photo_2026-07-11_11-34-30.jpg'

const STATS = [
  { value: '12', label: 'Rooms & Suites' },
  { value: '6+', label: 'Years Hosting Guests' },
  { value: '9,000+', label: 'Happy Guests' },
  { value: '15', label: 'Acres of Coffee Land' },
];

export default function About() {
  const containerRef = useReveal();

  return (
    <section id="about" className="section clh-about" ref={containerRef}>
      <div className="section-inner">
        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-6 reveal">
            <div className="clh-about__image-wrap">
              <img
                src={img}
                alt="Coffee estate hillside surrounding the hotel"
                loading="lazy"
              />
              <div className="clh-about__image-accent" aria-hidden="true" />
            </div>
          </div>

          <div className="col-12 col-lg-6 reveal reveal-delay-1">
            <LeafDivider />
            <p className="eyebrow">Our Story</p>
            <h2 className="section-heading">A Hotel Grown From the Land Around It</h2>
            <p className="section-sub" style={{ maxWidth: '100%' }}>
              Coffee Land Hotel sits on family land that has grown coffee for three
              generations. We built the hotel to share that land with travellers —
              a place to rest, slow down, and taste where coffee actually begins.
              Every room, and every table on the terrace, looks out onto the same
              hills our coffee is grown on.
            </p>

            <div className="clh-about__stats">
              {STATS.map((s) => (
                <div className="clh-about__stat" key={s.label}>
                  <span className="clh-about__stat-value">{s.value}</span>
                  <span className="clh-about__stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
