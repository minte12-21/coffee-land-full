import { useState } from "react";
import "./Footer.css";
import { Link } from "react-router-dom";

const QUICK_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Rooms", href: "/#rooms" },
  { label: "Menu", route: "/menu" },
  // { label: 'Terrace', href: '/#outdoor' },
  { label: "Gallery", href: "/#gallery" },
  { label: "Booking", href: "/#booking" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="clh-footer">
      <div className="section-inner clh-footer__grid">
        <div className="clh-footer__brand">
          <span className="clh-footer__logo">
            🌿 Coffee Land <em>Hotel</em>
          </span>
          <p>
            Boutique rooms and garden terrace dining, set among the hills where
            coffee was born.
          </p>
        </div>

        <div className="clh-footer__col">
          <h5>Quick Links</h5>
          <ul>
            {QUICK_LINKS.map((link) => (
              <li key={link.route || link.href}>
                {link.route ? (
                  <Link to={link.route}>{link.label}</Link>
                ) : (
                  <a href={link.href}>{link.label}</a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="clh-footer__col">
          <h5>Contact</h5>
          <ul className="clh-footer__contact">
            <li>Coffee Estate Road, Bonga</li>
            <li>+2519-17-57-03-56</li>
            <li>stay@coffeelandhotel.et</li>
          </ul>
        </div>

        {/* <div className="clh-footer__col clh-footer__newsletter">
          <h5>Stay Updated</h5>
          <p>Seasonal offers and coffee harvest events.</p>
          {subscribed ? (
            <p className="clh-footer__thanks">Thank you for subscribing!</p>
          ) : (
            <form onSubmit={handleSubscribe} className="clh-footer__form">
              <input type="email" required placeholder="Your email" value={email}
                onChange={(e) => setEmail(e.target.value)} aria-label="Email address" />
              <button type="submit" className="btn-terracotta">Join</button>
            </form>
          )}
        </div> */}
      </div>

      <div className="clh-footer__bottom">
        <p>
          &copy; {new Date().getFullYear()} Coffee Land Hotel. All rights
          reserved.
        </p>
        <p>Bonga, Kaffa Zone, Ethiopia</p>
        <p><a href="https://micore-sol.vercel.app/" target="_blank" rel="noopener noreferrer" className="clh-footer__credit">Developed by MICORE Solutions</a></p>
      </div>
    </footer>
  );
}
