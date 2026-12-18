import { ArrowUpRight } from 'lucide-react';
import { LOOKBOOK_TILES } from '../data/catalog';

export default function EditorialLookbook({ onSelectCategory }) {
  const handlePick = (category) => {
    onSelectCategory(category);
    const target = document.getElementById('catalogo');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="section" id="colecciones">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Esencia Visual</span>
          <h2 className="section-title">Metal Hecho Arte</h2>
          <p className="section-lead">
            Explora nuestras líneas emblemáticas en oro amarillo, blanco y rosa. Cada colección
            combina diseño contemporáneo con tradición joyera colombiana.
          </p>
        </div>

        <div className="lookbook-grid">
          {LOOKBOOK_TILES.map((tile) => {
            const layoutClass =
              tile.layout === 'tall'
                ? 'lookbook-tile--tall'
                : tile.layout === 'wide'
                  ? 'lookbook-tile--wide'
                  : '';

            return (
              <button
                key={tile.id}
                type="button"
                className={`lookbook-tile ${layoutClass}`}
                onClick={() => handlePick(tile.category)}
              >
                <img
                  src={tile.image}
                  alt={tile.title}
                  width="768"
                  height="960"
                  loading="lazy"
                  decoding="async"
                />
                <div className="lookbook-overlay">
                  <span className="lookbook-tag">{tile.tag}</span>
                  <h3 className="lookbook-title">{tile.title}</h3>
                  <span className="lookbook-cta">
                    Ver colección <ArrowUpRight size={15} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
