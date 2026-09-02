import { useEffect, useMemo, useRef, useState } from 'react';
import client from '../../api/client';
import './DynamicMenu.css';

const CATEGORY_ORDER = ['Breakfast', 'Lunch', 'Dinner', 'Drinks'];

const CATEGORY_LABELS = {
  All: { en: 'All', am: 'ሁሉም' },
  Breakfast: { en: 'Breakfast', am: 'ቁርስ' },
  Lunch: { en: 'Lunch', am: 'ምሳ' },
  Dinner: { en: 'Dinner', am: 'እራት' },
  Drinks: { en: 'Drinks', am: 'መጠጦች' },
};

function categoryLabel(cat, lang) {
  return CATEGORY_LABELS[cat]?.[lang] || cat;
}

export default function DynamicMenu() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const gridRef = useRef(null);

  const [lang, setLang] = useState('en'); // 'en' | 'am'
  const t = (item) => (lang === 'am' && item.title_am ? item.title_am : item.title);
  const d = (item) => (lang === 'am' && item.description_am ? item.description_am : item.description);

  const [theme, setTheme] = useState('light'); // 'light' | 'dark'

  const fetchProducts = () => {
    let cancelled = false;
    setStatus('loading');

    async function run() {
      try {
        const { data } = await client.get('/products');
        if (!cancelled) {
          setProducts(data);
          setStatus('ready');
        }
      } catch (err) {
        console.error('Failed to load menu:', err);
        if (!cancelled) setStatus('error');
      }
    }

    run();
    return () => { cancelled = true; };
  };

  useEffect(() => fetchProducts(), []);

  const categories = useMemo(() => {
    const unique = [...new Set(products.map((p) => p.category))];
    const sorted = unique.sort((a, b) => {
      const ai = CATEGORY_ORDER.indexOf(a);
      const bi = CATEGORY_ORDER.indexOf(b);
      if (ai === -1 && bi === -1) return a.localeCompare(b);
      if (ai === -1) return 1;
      if (bi === -1) return -1;
      return ai - bi;
    });
    return ['All', ...sorted];
  }, [products]);

  const visibleProducts = useMemo(() => {
    let list = products;

    if (activeCategory !== 'All') {
      list = list.filter((p) => p.category === activeCategory);
    }

    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.description && p.description.toLowerCase().includes(q))
      );
    }

    return list;
  }, [products, activeCategory, search]);

  useEffect(() => {
    if (!gridRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = gridRef.current.querySelectorAll('.dm-card');

    if (prefersReduced) {
      cards.forEach((el) => el.classList.add('dm-card--visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('dm-card--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    cards.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visibleProducts]);

  useEffect(() => {
    document.body.style.overflow = selectedProduct ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selectedProduct]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setSelectedProduct(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="menu" className={`dm ${theme === 'dark' ? 'dm--dark' : ''}`}>
      <div className="dm__container">
        <div className="dm__top-row">
          <div>
            <p className="dm__eyebrow">The Menu</p>
            <h1 className="dm__title">What we're serving</h1>
          </div>

          <div className="dm__top-controls">
            <div className="dm__lang-toggle">
              <button type="button" onClick={() => setLang('en')} className={lang === 'en' ? 'active' : ''}>EN</button>
              <button type="button" onClick={() => setLang('am')} className={lang === 'am' ? 'active' : ''}>አማ</button>
            </div>

            <button
              type="button"
              className="dm__theme-toggle"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>
        </div>

        {status === 'ready' && (
          <div className="dm__search-wrap">
            <svg className="dm__search-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                d="M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm9 2-4.35-4.35"
              />
            </svg>
            <input
              type="text"
              className="dm__search"
              placeholder="Search the menu…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search the menu"
            />
          </div>
        )}

        {status === 'ready' && categories.length > 2 && (
          <div className="dm__tabs" role="tablist" aria-label="Menu categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`dm__tab ${activeCategory === cat ? 'dm__tab--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {categoryLabel(cat, lang)}
              </button>
            ))}
          </div>
        )}

        {status === 'loading' && (
          <div className="dm__grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <div className="dm-skel" key={i}>
                <div className="dm-skel__img" />
                <div className="dm-skel__line dm-skel__line--wide" />
                <div className="dm-skel__line dm-skel__line--narrow" />
              </div>
            ))}
          </div>
        )}

        {status === 'error' && (
          <div className="dm__state">
            <p>Couldn't load the menu just now.</p>
            <button type="button" className="dm__retry" onClick={fetchProducts}>
              Try again
            </button>
          </div>
        )}

        {status === 'ready' && visibleProducts.length === 0 && (
          <div className="dm__state">
            <p>
              {search
                ? `Nothing matches "${search}".`
                : 'Nothing here yet — check back soon.'}
            </p>
          </div>
        )}

        {status === 'ready' && visibleProducts.length > 0 && (
          <div className="dm__grid" ref={gridRef}>
            {visibleProducts.map((item) => (
              <article
                className="dm-card"
                key={item.id}
                onClick={() => setSelectedProduct(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') setSelectedProduct(item); }}
              >
                <div className="dm-card__image-wrap">
                  <img
                    src={item.image_url}
                    alt={t(item)}
                    loading="lazy"
                    className="dm-card__image"
                  />
                </div>
                <div className="dm-card__body">
                  <h3 className="dm-card__title">{t(item)}</h3>
                  {d(item) && <p className="dm-card__desc">{d(item)}</p>}
                  <span className="dm-card__price">
                    {Number(item.price).toFixed(0)} ETB
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedProduct && (
        <div className="dm-modal__overlay" onClick={() => setSelectedProduct(null)}>
          <div
            className="dm-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={t(selectedProduct)}
          >
            <button
              type="button"
              className="dm-modal__close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close"
            >
              ✕
            </button>
            <div className="dm-modal__image-wrap">
              <img
                src={selectedProduct.image_url}
                alt={t(selectedProduct)}
                className="dm-modal__image"
              />
            </div>
            <div className="dm-modal__body">
              <span className="dm-modal__category">
                {categoryLabel(selectedProduct.category, lang)}
              </span>
              <h2 className="dm-modal__title">{t(selectedProduct)}</h2>
              {d(selectedProduct) && <p className="dm-modal__desc">{d(selectedProduct)}</p>}
              <span className="dm-modal__price">
                {Number(selectedProduct.price).toFixed(0)} ETB
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}