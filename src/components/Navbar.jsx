import { useState } from 'react';
import { Menu, X, UserPlus } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';
import { WhatsAppLogo } from './SocialIcons';

const NAV_LINKS = [
  { label: 'Reservas', href: '#reservas' },
  { label: 'Colecciones', href: '#colecciones' },
  { label: 'Catálogo', href: '#catalogo' },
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
      <a href="#contenido-principal" className="skip-link">
        Saltar al contenido principal
      </a>

      <div className="top-bar">
        ORO 18K CERTIFICADO (LEY 750) · ENVÍOS ASEGURADOS A TODA COLOMBIA · TALLER EN MEDELLÍN
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a href="#inicio" className="brand-link" aria-label="Plutón Joyería - Inicio">
            <img
              src="/images/brand/pluton-wordmark.png"
              alt="Plutón Joyería"
              width="156"
              height="36"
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
            <a href="#reservas" className="btn-pill btn-pill-primary header-whatsapp">
              <UserPlus size={16} aria-hidden="true" />
              Crear cuenta
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="social-circle-btn header-whatsapp"
              aria-label="Escribir a Plutón Joyería por WhatsApp"
              title="WhatsApp"
            >
              <WhatsAppLogo size={18} />
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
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
            <WhatsAppLogo size={16} />
            Escribir por WhatsApp
          </a>
        </nav>
      </header>
    </>
  );
}
