import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/catalog';

const NAV_LINKS = [
  { label: 'Colecciones', href: '#colecciones' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Reservas', href: '#reservas' },
  { label: 'Diseña tu Joya', href: '#fabricacion' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsappHref = buildWhatsAppUrl(
    'Hola Plutón Joyería, me gustaría recibir asesoría sobre sus joyas en oro 18K.'
  );

  return (
    <>
      <div className="top-bar">
        ORO 18K CERTIFICADO (LEY 750) · ENVÍOS ASEGURADOS A TODA COLOMBIA · TALLER EN MEDELLÍN
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a href="#inicio" className="brand-link" aria-label="Plutón Joyería - Inicio">
            <img
              src="/images/brand/pluton-wordmark.png"
              alt="Plutón Joyería"
              className="brand-wordmark"
            />
          </a>

          <nav className="desktop-nav" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn-pill btn-pill-primary header-whatsapp"
            >
              <MessageCircle size={16} />
              Asesoría
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <nav
          className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
          aria-label="Navegación móvil"
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn-pill btn-pill-primary"
            style={{ marginTop: '0.5rem' }}
          >
            <MessageCircle size={16} />
            Escribir por WhatsApp
          </a>
        </nav>
      </header>
    </>
  );
}
