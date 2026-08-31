import { useMemo, useState } from 'react';
import menuItems, { menuCategories } from '../../data/menuData';
import LeafDivider from '../LeafDivider';
import useReveal from '../../hooks/useReveal';
import './Menu.css';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const containerRef = useReveal();

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return menuItems;
    return menuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="menu" className="section clh-menu" ref={containerRef}>
      <div className="section-inner">
        <div className="text-center mx-auto reveal" style={{ maxWidth: 640 }}>
          <LeafDivider />
          <p className="eyebrow justify-content-center">Dining</p>
          <h2 className="section-heading">Our Menu</h2>
          <p className="section-sub mx-auto">
            Served indoors or out on the terrace — the same estate-grown menu,
            wherever you choose to sit.
          </p>
        </div>

        <div className="clh-menu__filters reveal">
          {['All', ...menuCategories].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`clh-menu__filter-btn ${activeCategory === cat ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="row g-4 mt-2">
          {filtered.map((item, i) => (
            <div className="col-12 col-sm-6 col-lg-4" key={item.id}>
              <article className={`clh-menu-card reveal reveal-delay-${(i % 3) + 1}`}>
                <div className="clh-menu-card__image-wrap">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="clh-menu-card__badge">{item.category}</span>
                </div>
                <div className="clh-menu-card__body">
                  <div className="clh-menu-card__top">
                    <h3>{item.name}</h3>
                    {/* <span className="clh-menu-card__price">{item.price} ETB</span> */}
                  </div>
                  <p>{item.description}</p>
                </div>
              </article>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center mt-4">No dishes found in this category yet.</p>
        )}
      </div>
    </section>
  );
}
