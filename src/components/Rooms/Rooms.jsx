import rooms from '../../data/roomsData';
import LeafDivider from '../LeafDivider';
import useReveal from '../../hooks/useReveal';
import './Rooms.css';

export default function Rooms() {
  const containerRef = useReveal();

  return (
    <section id="rooms" className="section clh-rooms" ref={containerRef}>
      <div className="section-inner">
        <div className="text-center mx-auto reveal" style={{ maxWidth: 640 }}>
          <LeafDivider />
          <p className="eyebrow justify-content-center">Where You'll Stay</p>
          <h2 className="section-heading">Rooms &amp; Suites</h2>
          <p className="section-sub mx-auto">
            Each room looks out onto the estate — quiet, comfortable, and built for
            slow mornings with a cup of something good.
          </p>
        </div>

        <div className="row g-4 mt-4">
          {rooms.map((room, i) => (
            <div className="col-12 col-md-6" key={room.id}>
              <article className={`clh-room-card reveal reveal-delay-${(i % 2) + 1}`}>
                <div className="clh-room-card__image-wrap">
                  <img src={room.image} alt={room.name} loading="lazy" />
                  {/* {room.featured && <span className="clh-room-card__badge">Most Booked</span>} */}
                </div>
                <div className="clh-room-card__body">
                  <div className="clh-room-card__top">
                    <h3>{room.name}</h3>
                    <span className="clh-room-card__price">
                      {/* {room.price} ETB<small>/night</small> */}
                    </span>
                  </div>
                  {/* <p className="clh-room-card__meta">
                    {room.size} · {room.guests} Guests · {room.beds}
                  </p>
                  <p className="clh-room-card__desc">{room.description}</p>
                  <ul className="clh-room-card__amenities">
                    {room.amenities.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul> */}
                  <a href="#booking" className="btn-terracotta clh-room-card__cta">
                    Book This Room
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
