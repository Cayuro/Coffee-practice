import { useState } from 'react';
import { MapPin, Mail, Clock, Send } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/catalog';
import { submitInquiry } from '../services/api';
import { WhatsAppLogo, InstagramLogo, TikTokLogo } from './SocialIcons';

export default function ContactSection({ onOpenLegal }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    topic: 'Consulta sobre una joya del catálogo',
    message: '',
    consentAccepted: false,
  });
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: '', text: '' });

    if (!form.consentAccepted) {
      setStatus({
        type: 'error',
        text: 'Debes aceptar la Política de Privacidad (Ley 1581) y los Términos y Condiciones antes de enviar tus datos.',
      });
      return;
    }

    const result = await submitInquiry(form);
    if (result?.whatsappRedirectUrl) {
      window.open(result.whatsappRedirectUrl, '_blank', 'noopener,noreferrer');
    }
    setStatus({
      type: 'success',
      text: '¡Listo! Abrimos WhatsApp con tu mensaje preparado para que recibas atención directa.',
    });
  };

  return (
    <section className="section" id="contacto">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Atención Directa</span>
          <h2 className="section-title">Contacta Plutón</h2>
          <p className="section-lead">
            ¿Tienes dudas o buscas una pieza especial? Escríbenos directamente y te asesoramos sin
            intermediarios.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-panel">
            <div>
              <h3>Visítanos o Escríbenos</h3>
              <p style={{ opacity: 0.82, marginTop: '0.5rem', fontSize: '0.94rem' }}>
                Atención personalizada en nuestro punto físico en Medellín y envíos asegurados a
                todo el país.
              </p>
            </div>

            <ul className="contact-list">
              <li>
                <WhatsAppLogo size={18} />
                <div>
                  <small>WhatsApp Directo</small>
                  <a
                    href={buildWhatsAppUrl('Hola Plutón Joyería, necesito asesoría.')}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {BRAND.whatsappDisplay}
                  </a>
                </div>
              </li>
              <li>
                <MapPin size={18} aria-hidden="true" />
                <div>
                  <small>Punto de Venta</small>
                  <span>{BRAND.address}</span>
                </div>
              </li>
              <li>
                <Clock size={18} aria-hidden="true" />
                <div>
                  <small>Horario</small>
                  <span>{BRAND.hours}</span>
                </div>
              </li>
              <li>
                <Mail size={18} aria-hidden="true" />
                <div>
                  <small>Correo</small>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </div>
              </li>
            </ul>

            <div className="social-pill-row" aria-label="Redes sociales de Plutón Joyería">
              <a
                href={buildWhatsAppUrl('Hola Plutón Joyería, necesito asesoría.')}
                target="_blank"
                rel="noreferrer"
                className="social-brand-pill"
              >
                <WhatsAppLogo size={18} />
                WhatsApp
              </a>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noreferrer"
                className="social-brand-pill"
              >
                <InstagramLogo size={18} />
                Instagram
              </a>
              <a
                href={BRAND.tiktok}
                target="_blank"
                rel="noreferrer"
                className="social-brand-pill"
              >
                <TikTokLogo size={18} />
                TikTok
              </a>
            </div>
          </div>

          <form className="contact-form-card" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="contact-name">Nombre</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Tu nombre completo"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-phone">WhatsApp / Teléfono</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+57 300 000 0000"
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-topic">¿En qué podemos ayudarte?</label>
              <select id="contact-topic" name="topic" value={form.topic} onChange={handleChange}>
                <option value="Consulta sobre una joya del catálogo">
                  Consulta sobre una joya del catálogo
                </option>
                <option value="Fabricación de joya personalizada">
                  Fabricación de joya personalizada
                </option>
                <option value="Argollas matrimoniales o compromiso">
                  Argollas matrimoniales o compromiso
                </option>
                <option value="Servicios de taller y reparación">
                  Servicios de taller y reparación
                </option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Mensaje</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Cuéntanos qué pieza te interesa, talla o cualquier inquietud..."
              />
            </div>

            <label className="consent-check" htmlFor="contact-consent">
              <input
                id="contact-consent"
                name="consentAccepted"
                type="checkbox"
                checked={form.consentAccepted}
                onChange={handleChange}
              />
              <span>
                Autorizo el tratamiento de mis datos según la{' '}
                <button
                  type="button"
                  className="inline-legal-link"
                  onClick={() => onOpenLegal?.('privacy')}
                >
                  Política de Privacidad (Ley 1581)
                </button>{' '}
                y acepto los{' '}
                <button
                  type="button"
                  className="inline-legal-link"
                  onClick={() => onOpenLegal?.('terms')}
                >
                  Términos y Condiciones
                </button>
                .
              </span>
            </label>

            <button type="submit" className="btn-pill btn-pill-primary" style={{ width: '100%' }}>
              <Send size={16} aria-hidden="true" />
              Enviar Mensaje por WhatsApp
            </button>

            {status.text && (
              <p
                className={`form-feedback ${
                  status.type === 'error' ? 'form-feedback--error' : ''
                }`}
                role="status"
              >
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
