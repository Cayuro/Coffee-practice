import { useState } from 'react';
import { MapPin, Phone, Mail, Instagram, Clock, Send } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/catalog';

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    topic: 'Consulta sobre una joya del catálogo',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = [
      `Hola Plutón Joyería, soy ${form.name}.`,
      form.phone ? `Mi teléfono: ${form.phone}` : null,
      `Motivo: ${form.topic}`,
      `Mensaje: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
    setSent(true);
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
                <Phone size={18} />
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
                <MapPin size={18} />
                <div>
                  <small>Punto de Venta</small>
                  <span>{BRAND.address}</span>
                </div>
              </li>
              <li>
                <Clock size={18} />
                <div>
                  <small>Horario</small>
                  <span>{BRAND.hours}</span>
                </div>
              </li>
              <li>
                <Mail size={18} />
                <div>
                  <small>Correo</small>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </div>
              </li>
              <li>
                <Instagram size={18} />
                <div>
                  <small>Redes Sociales</small>
                  <span>
                    <a href={BRAND.instagram} target="_blank" rel="noreferrer">
                      Instagram {BRAND.instagramHandle}
                    </a>{' '}
                    ·{' '}
                    <a href={BRAND.tiktok} target="_blank" rel="noreferrer">
                      TikTok {BRAND.tiktokHandle}
                    </a>
                  </span>
                </div>
              </li>
            </ul>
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

            <button type="submit" className="btn-pill btn-pill-primary" style={{ width: '100%' }}>
              <Send size={16} />
              Enviar Mensaje por WhatsApp
            </button>

            {sent && (
              <p className="form-feedback" role="status">
                ¡Listo! Abrimos WhatsApp con tu mensaje preparado para que recibas atención directa.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
