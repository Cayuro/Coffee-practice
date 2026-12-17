import { useEffect, useMemo, useState } from 'react';
import { Search, ZoomIn } from 'lucide-react';
import { CATEGORIES, PRODUCTS, formatCOP } from '../data/catalog';
import { fetchProducts } from '../services/api';

export default function CatalogSection({ activeCategory, onCategoryChange, onInspectProduct }) {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState(PRODUCTS);

  useEffect(() => {
    let active = true;
    fetchProducts().then((items) => {
      if (active && Array.isArray(items) && items.length > 0) {
        setProducts(items);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'Todos' || product.category === activeCategory;
      const matchesQuery =
        !normalized ||
        product.name.toLowerCase().includes(normalized) ||
        product.specs.toLowerCase().includes(normalized) ||
        product.category.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query, products]);

  return (
    <section className="section" id="catalogo">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Catálogo Plutón</span>
          <h2 className="section-title">Piezas Seleccionadas</h2>
          <p className="section-lead">
            Pasa el cursor sobre cada pieza para descubrir otro ángulo o haz clic para inspeccionar
            en detalle y consultar disponibilidad directa por WhatsApp.
          </p>
        </div>

        <div className="catalog-controls">
          <div className="filter-pills" role="tablist" aria-label="Filtrar por categoría">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => onCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={16} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar anillos, topos, zafiro..."
              aria-label="Buscar joyas"
            />
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <p className="section-lead" style={{ textAlign: 'center', paddingBlock: '3rem' }}>
            No encontramos piezas con ese filtro. Prueba otra categoría o escríbenos para fabricarla
            a medida.
          </p>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <article key={product.id} className="product-card">
                <div
                  className="product-media"
                  role="button"
                  tabIndex={0}
                  onClick={() => onInspectProduct(product)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      onInspectProduct(product);
                    }
                  }}
                  aria-label={`Ver detalles de ${product.name}`}
                >
                  {product.badge && (
                    <span
                      className={`product-badge ${
                        product.badge === 'Pieza de Autor' ? 'product-badge--sage' : ''
                      }`}
                    >
                      {product.badge}
                    </span>
                  )}

                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className={`product-img product-img--main ${
                      product.hoverImage ? 'has-hover' : ''
                    }`}
                  />

                  {product.hoverImage && (
                    <img
                      src={product.hoverImage}
                      alt={`${product.name} — vista alternativa`}
                      loading="lazy"
                      className="product-img product-img--hover"
                    />
                  )}

                  <span className="product-quick-hint" aria-hidden="true">
                    <ZoomIn size={16} />
                  </span>
                </div>

                <div className="product-info">
                  <div>
                    <p className="product-category">{product.category}</p>
                    <h3 className="product-title">{product.name}</h3>
                    <p className="product-specs">{product.specs}</p>
                  </div>

                  <div>
                    <p className="product-price">{formatCOP(product.price)}</p>
                    <button
                      type="button"
                      className="product-btn"
                      onClick={() => onInspectProduct(product)}
                    >
                      Ver Detalle
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
