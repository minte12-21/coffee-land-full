import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa';
import LeafDivider from '../LeafDivider';
import useReveal from '../../hooks/useReveal';
import './Contact.css';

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

          <div className="col-12 col-lg-7 reveal reveal-delay-2">
            <div className="clh-contact__map">
              <iframe
                title="Coffee Land Hotel location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1796.9291427836283!2d36.2465829580916!3d7.267732846273473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17aebd6bf0a2973d%3A0x1fb400b1ccd147f7!2sCoffee%20Land%20Hotel!5e1!3m2!1sen!2set!4v1788414925305!5m2!1sen!2set"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}