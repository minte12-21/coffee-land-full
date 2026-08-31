import { useState } from 'react';
import testimonials from '../../data/testimonialsData';
import LeafDivider from '../LeafDivider';
import useReveal from '../../hooks/useReveal';
import './Testimonials.css';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const containerRef = useReveal();

  const goTo = (i) => setIndex((i + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="section clh-testimonials" ref={containerRef}>
      <div className="section-inner">
        <div className="text-center mx-auto reveal" style={{ maxWidth: 640 }}>
          <LeafDivider />
          <p className="eyebrow justify-content-center">Guest Voices</p>
          <h2 className="section-heading">What Guests Are Saying</h2>
        </div>

        <div className="clh-testimonials__carousel reveal reveal-delay-1">
          <button className="clh-testimonials__arrow" onClick={() => goTo(index - 1)} aria-label="Previous testimonial">‹</button>

          <div className="clh-testimonials__track">
            {testimonials.map((t, i) => (
              <div key={t.id} className={`clh-testimonials__card ${i === index ? 'is-active' : ''}`} aria-hidden={i !== index}>
                <div className="clh-testimonials__stars" aria-label={`${t.rating} out of 5 stars`}>
                  {'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}
                </div>
                <p className="clh-testimonials__quote">&ldquo;{t.quote}&rdquo;</p>
                <div className="clh-testimonials__person">
                  <img src={t.avatar} alt={t.name} loading="lazy" />
                  <div>
                    <span className="clh-testimonials__name">{t.name}</span>
                    <span className="clh-testimonials__role">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="clh-testimonials__arrow" onClick={() => goTo(index + 1)} aria-label="Next testimonial">›</button>
        </div>

        <div className="clh-testimonials__dots">
          {testimonials.map((t, i) => (
            <button key={t.id} className={`clh-testimonials__dot ${i === index ? 'is-active' : ''}`} onClick={() => goTo(i)} aria-label={`Go to testimonial ${i + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
