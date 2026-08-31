import { useEffect, useState } from 'react';
import galleryData from '../../data/galleryData';
import LeafDivider from '../LeafDivider';
import useReveal from '../../hooks/useReveal';
import './Gallery.css';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const containerRef = useReveal();

  const close = () => setActiveIndex(null);
  const showPrev = () => setActiveIndex((i) => (i - 1 + galleryData.length) % galleryData.length);
  const showNext = () => setActiveIndex((i) => (i + 1) % galleryData.length);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  return (
    <section id="gallery" className="section clh-gallery" ref={containerRef}>
      <div className="section-inner">
        <div className="text-center mx-auto reveal" style={{ maxWidth: 640 }}>
          <LeafDivider />
          <p className="eyebrow justify-content-center">Around the Grounds</p>
          <h2 className="section-heading">Gallery</h2>
          <p className="section-sub mx-auto">Rooms, terrace, and the estate that surrounds them.</p>
        </div>

        <div className="clh-gallery__grid mt-4">
          {galleryData.map((photo, i) => (
            <button
              key={photo.id}
              type="button"
              className={`clh-gallery__item reveal reveal-delay-${(i % 4) + 1} ${photo.tall ? 'clh-gallery__item--tall' : ''}`}
              onClick={() => setActiveIndex(i)}
              aria-label={`Open image: ${photo.alt}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <span className="clh-gallery__zoom">＋</span>
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div className="clh-lightbox" role="dialog" aria-modal="true">
          <button className="clh-lightbox__close" onClick={close} aria-label="Close preview">✕</button>
          <button className="clh-lightbox__nav clh-lightbox__nav--prev" onClick={showPrev} aria-label="Previous image">‹</button>
          <img className="clh-lightbox__image" src={galleryData[activeIndex].src} alt={galleryData[activeIndex].alt} />
          <button className="clh-lightbox__nav clh-lightbox__nav--next" onClick={showNext} aria-label="Next image">›</button>
        </div>
      )}
    </section>
  );
}
