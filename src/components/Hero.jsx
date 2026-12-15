import { ShieldCheck, Sparkles, Gem, MapPin, ArrowRight } from 'lucide-react';
import { BRAND } from '../data/catalog';

export default function Hero() {
  return (
    <>
      <section className="hero hero--pluton" id="inicio">
        <div className="container hero-grid">
          <div>
            <span className="hero-kicker">
              <Sparkles size={14} />
              Alta Joyería Artesanal · Medellín
            </span>

            <h1 className="hero-title">
              La elegancia se <em>esculpe</em> en cada detalle
            </h1>

            <p className="hero-desc">
              {BRAND.tagline} Piezas en oro 18K garantizado, esmeraldas colombianas y fabricación
              personalizada en manos de nuestros artesanos.
            </p>

            <div className="hero-cta-group">
              <a href="#catalogo" className="btn-pill btn-pill-gold">
                Explorar Catálogo
                <ArrowRight size={16} />
              </a>
              <a href="#fabricacion" className="btn-pill btn-pill-outline-light">
                Diseña tu Joya
              </a>
            </div>

            <div className="hero-metrics">
              <div>
                <span className="metric-value">18K</span>
                <span className="metric-label">Oro Ley 750 Certificado</span>
              </div>
              <div>
                <span className="metric-value">100%</span>
                <span className="metric-label">Hecho en Colombia</span>
              </div>
              <div>
                <span className="metric-value">A medida</span>
                <span className="metric-label">Taller Propio</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-stage">
              <img
                src="/images/editorial/collar-3d.png"
                alt="Collar escultórico en oro 18K de Plutón Joyería"
              />

              <div className="hero-stage-caption">
                <div>
                  <strong>Pieza de Autor · Ouroboros 18K</strong>
                  <span>Modelado 3D y fundición artesanal bajo pedido</span>
                </div>
                <img
                  src="/images/brand/pluton-emblem.png"
                  alt="Emblema Plutón"
                  className="hero-emblem-badge"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="trust-strip">
        <div className="container trust-grid">
          <div className="trust-item">
            <ShieldCheck size={18} />
            <span>Garantía de Pureza 18K</span>
          </div>
          <div className="trust-item">
            <Gem size={18} />
            <span>Gemas Naturales Certificadas</span>
          </div>
          <div className="trust-item">
            <Sparkles size={18} />
            <span>Fabricación Personalizada</span>
          </div>
          <div className="trust-item">
            <MapPin size={18} />
            <span>Punto Físico en Medellín</span>
          </div>
        </div>
      </div>
    </>
  );
}
