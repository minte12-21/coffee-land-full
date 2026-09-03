import LeafDivider from "../LeafDivider";
import useReveal from "../../hooks/useReveal";
import "./Booking.css";
import bookingImg from "../../../images/photo_2026-07-11_12-52-01.jpg";

export default function Booking() {
  const containerRef = useReveal();

  return (
    <section id="booking" className="section clh-booking" ref={containerRef}>
      <div className="section-inner">
        <div className="clh-booking__container">
          <div className="clh-booking__left reveal">
            <LeafDivider />
            <p className="eyebrow">Reserve Your Stay</p>
            <h2 className="section-heading">Book Your Room</h2>
            <p className="section-sub">
              Choose your dates and room, and we'll confirm availability by
              phone shortly after you submit.
            </p>

            <div className="clh-booking__actions">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=mintesinotmesfin1221@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-terracotta"
              >
                Email Owner
              </a>
              <button type="button" className="btn-terracotta">
                Phone Number +251917654321
              </button>
            </div>
          </div>

          <div className="clh-booking__right reveal reveal-delay-1">
            <div className="clh-booking__image-wrap">
              <img src={bookingImg} alt="Coffee Land Hotel" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
