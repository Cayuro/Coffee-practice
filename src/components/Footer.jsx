import { BRAND, buildWhatsAppUrl } from '../data/catalog';

export default function Footer({ onOpenLegal }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand footer-col">
            <img
              src="/images/brand/pluton-wordmark-gold.png"
              alt="Plutón Joyería"
              className="footer-logo"
            />
            <p>
              Joyería artesanal en oro de 18 kilates certificada en Medellín. Piezas únicas,
              gemas naturales y fabricación a medida con garantía de autenticidad.
            </p>
          </div>

          <div className="footer-col">
            <h4>Explorar</h4>
            <ul>
              <li>
                <a href="#colecciones">Colecciones</a>
              </li>
              <li>
                <a href="#catalogo">Catálogo 18K</a>
              </li>
              <li>
                <a href="#fabricacion">Diseña tu Joya</a>
              </li>
              <li>
                <a href="#servicios">Servicios de Taller</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contacto</h4>
            <ul>
              <li>
                <a
                  href={buildWhatsAppUrl('Hola Plutón Joyería, deseo recibir asesoría.')}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp: {BRAND.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </li>
              <li>
                <a href={BRAND.instagram} target="_blank" rel="noreferrer">
                  Instagram {BRAND.instagramHandle}
                </a>
              </li>
              <li>
                <a href={BRAND.tiktok} target="_blank" rel="noreferrer">
                  TikTok {BRAND.tiktokHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {BRAND.name}. Todos los derechos reservados.</span>
          <div className="footer-legal-links">
            <button type="button" onClick={() => onOpenLegal?.('privacy')}>
              Privacidad (Ley 1581)
            </button>
            <button type="button" onClick={() => onOpenLegal?.('cookies')}>
              Cookies
            </button>
            <button type="button" onClick={() => onOpenLegal?.('terms')}>
              Términos
            </button>
          </div>
          <span>{BRAND.address}</span>
        </div>
      </div>
    </footer>
  );
}
