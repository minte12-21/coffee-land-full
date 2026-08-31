import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa';
import LeafDivider from '../LeafDivider';
import useReveal from '../../hooks/useReveal';
import './Contact.css';
import mapimg from '../../../images/photo_2026-07-11_10-30-15.jpg';

const SOCIALS = [
  { 
    label: 'Facebook', 
    href: 'https://web.facebook.com/CoffeelandHotelBonga/?_rdc=1&_rdr#', 
    icon: <FaFacebookF /> 
  },
  // { 
  //   label: 'Instagram', 
  //   href: 'https://instagram.com', 
  //   icon: <FaInstagram /> 
  // },
  { 
    label: 'TikTok', 
    href: 'https://www.tiktok.com/@coffeeland.hotel', 
    icon: <FaTiktok /> 
  },
];

export default function Contact() {
  const containerRef = useReveal();

  return (
    <section id="contact" className="section clh-contact" ref={containerRef}>
      <div className="section-inner">
        <div className="text-center mx-auto reveal" style={{ maxWidth: 640 }}>
          <LeafDivider />
          <p className="eyebrow justify-content-center">Find Us</p>
          <h2 className="section-heading">Visit Coffee Land Hotel</h2>
        </div>

        <div className="row g-4 mt-3">
          <div className="col-12 col-lg-5 reveal reveal-delay-1">
            <div className="clh-contact__info">
              <div className="clh-contact__item">
                <span className="clh-contact__icon">📍</span>
                <div><h4>Address</h4><p>Bonga, Kaffa Zone, Ethiopia</p></div>
              </div>
              <div className="clh-contact__item">
                <span className="clh-contact__icon">📞</span>
                <div><h4>Phone</h4><p> +2519-17-57-03-56</p></div>
              </div>
              <div className="clh-contact__item">
                <span className="clh-contact__icon">✉️</span>
                <div><h4>Email</h4><p>stay@coffeelandhotel.et</p></div>
              </div>
              <div className="clh-contact__item">
                <span className="clh-contact__icon">🕒</span>
                <div><h4>Opening Hours</h4><p>Everyday 12:00 AM - 12:00 AM</p></div>
              </div>

              <div className="clh-contact__socials">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="clh-contact__social-icon">
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* <div className="col-12 col-lg-7 reveal reveal-delay-2">
            <div className="clh-contact__map">
              <iframe
                title="Coffee Land Hotel location"
                src="https://www.google.com/maps?q=Bonga,Ethiopia&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div> */}

          <div className="col-12 col-lg-7 reveal reveal-delay-2">
            <div className="clh-contact__image-wrap">
              <img 
                src={mapimg}
                alt="Coffee Land Hotel" 
                loading="lazy" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}