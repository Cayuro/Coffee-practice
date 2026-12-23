import { useEffect, useRef, useState } from 'react';
import { X, ZoomIn, ZoomOut, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl, formatCOP } from '../data/catalog';
import { WhatsAppLogo } from './SocialIcons';

export default function ProductModal({ product, onClose }) {
  const dialogRef = useRef(null);
  const [activeImage, setActiveImage] = useState(product?.image || '');
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product) {
      setActiveImage(product.image);
      setZoomed(false);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

  if (!product) {
    return <dialog ref={dialogRef} className="native-dialog" aria-hidden="true" />;
  }

  const images = [product.image, product.hoverImage].filter(Boolean);
  const consultUrl = buildWhatsAppUrl(
    `Hola Plutón Joyería, quiero consultar disponibilidad y detalles de: ${product.name} (Ref: ${product.ref}).`
  );

  return (
    <dialog
      ref={dialogRef}
      className="native-dialog native-dialog--product"
      aria-labelledby="modal-product-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="modal-dialog">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar vista de detalle"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="modal-gallery">
          <div
            className={`modal-main-img ${zoomed ? 'is-zoomed' : ''}`}
            onClick={() => setZoomed((prev) => !prev)}
            title={zoomed ? 'Reducir zoom' : 'Ampliar imagen'}
          >
            <img src={activeImage} alt={product.name} width="600" height="600" />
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
                  <img src={src} alt="" width="64" height="64" />
                </button>
              ))}
            </div>

            <button
              type="button"
              className="filter-pill"
              onClick={() => setZoomed((prev) => !prev)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              {zoomed ? <ZoomOut size={14} aria-hidden="true" /> : <ZoomIn size={14} aria-hidden="true" />}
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
            <ShieldCheck size={16} aria-hidden="true" /> Oro 18K garantizado · Asesoría directa sin
            pagos en línea
          </p>

          <div style={{ marginTop: '0.75rem' }}>
            <a
              href={consultUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-pill btn-pill-primary"
              style={{ width: '100%' }}
            >
              <WhatsAppLogo size={16} />
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
