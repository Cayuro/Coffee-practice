import { useEffect, useState } from 'react';
import { X, MessageCircle, ZoomIn, ZoomOut, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl, formatCOP } from '../data/catalog';

export default function ProductModal({ product, onClose }) {
  const [activeImage, setActiveImage] = useState(product?.image || '');
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!product) return;
    setActiveImage(product.image);
    setZoomed(false);

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const images = [product.image, product.hoverImage].filter(Boolean);
  const consultUrl = buildWhatsAppUrl(
    `Hola Plutón Joyería, quiero consultar disponibilidad y detalles de: ${product.name} (Ref: ${product.ref}).`
  );

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div className="modal-dialog" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar vista de detalle"
        >
          <X size={20} />
        </button>

        <div className="modal-gallery">
          <div
            className={`modal-main-img ${zoomed ? 'is-zoomed' : ''}`}
            onClick={() => setZoomed((prev) => !prev)}
            title={zoomed ? 'Reducir zoom' : 'Ampliar imagen'}
          >
            <img src={activeImage} alt={product.name} />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <div className="modal-thumbs">
              {images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  className={`modal-thumb ${activeImage === src ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveImage(src);
                    setZoomed(false);
                  }}
                  aria-label={`Ver foto ${index + 1} de ${product.name}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>

            <button
              type="button"
              className="filter-pill"
              onClick={() => setZoomed((prev) => !prev)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              {zoomed ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
              {zoomed ? 'Alejar' : 'Acercar'}
            </button>
          </div>
        </div>

        <div className="modal-details">
          <span className="eyebrow" style={{ marginBottom: 0 }}>
            {product.category}
          </span>
          <h3 id="modal-product-title">{product.name}</h3>
          <p className="modal-price">{formatCOP(product.price)}</p>
          <p className="section-lead" style={{ fontSize: '0.95rem' }}>
            {product.description}
          </p>

          <div className="modal-meta">
            <span className="meta-chip">Ref. {product.ref}</span>
            <span className="meta-chip">{product.specs}</span>
          </div>

          <p
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.84rem',
              color: 'var(--color-brand-muted)',
              marginTop: '0.25rem',
            }}
          >
            <ShieldCheck size={16} /> Oro 18K garantizado · Asesoría directa sin pagos en línea
          </p>

          <div style={{ marginTop: '0.75rem' }}>
            <a
              href={consultUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-pill btn-pill-primary"
              style={{ width: '100%' }}
            >
              <MessageCircle size={16} />
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
