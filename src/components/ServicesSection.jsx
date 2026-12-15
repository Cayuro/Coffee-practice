import { Sparkles, ShieldCheck, Wrench, Scissors } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl, formatCOP } from '../data/catalog';

const ICONS = {
  sparkles: Sparkles,
  shield: ShieldCheck,
  wrench: Wrench,
  scissors: Scissors,
};

export default function ServicesSection() {
  return (
    <section className="section" id="servicios">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Cuidado & Precisión</span>
          <h2 className="section-title">Servicios de Taller</h2>
          <p className="section-lead">
            Mantenemos tus piezas impecables con tecnología de precisión y el oficio de nuestros
            maestros joyeros en Medellín.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon] || Sparkles;
            return (
              <article key={service.id} className="service-card service-card--graphic">
                <div className="service-icon-badge" aria-hidden="true">
                  <Icon size={22} />
                </div>
                <div className="service-body">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <span className="service-price">Desde {formatCOP(service.price)}</span>
                  <a
                    href={buildWhatsAppUrl(
                      `Hola Plutón Joyería, quiero agendar el servicio de ${service.name}.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="product-btn"
                    style={{ textAlign: 'center', textDecoration: 'none', marginTop: '0.6rem' }}
                  >
                    Agendar
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
