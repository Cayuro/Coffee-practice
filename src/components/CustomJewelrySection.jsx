import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';
import { WhatsAppLogo } from './SocialIcons';

const JEWEL_TYPES = ['Anillo', 'Argollas Matrimoniales', 'Aretes', 'Cadena', 'Pulsera', 'Dije'];
const METALS = ['Oro Amarillo 18K', 'Oro Rosa 18K', 'Oro Blanco 18K'];
const STONES = [
  'Sin piedra (solo oro)',
  'Esmeralda Colombiana',
  'Diamante Natural',
  'Zafiro',
  'Circón',
];

export default function CustomJewelrySection() {
  const [type, setType] = useState(JEWEL_TYPES[0]);
  const [metal, setMetal] = useState(METALS[0]);
  const [stone, setStone] = useState(STONES[1]);
  const [notes, setNotes] = useState('');

  const whatsappMessage = [
    'Hola Plutón Joyería, quiero cotizar una joya personalizada:',
    `• Tipo de joya: ${type}`,
    `• Metal: ${metal}`,
    `• Piedra / detalle: ${stone}`,
    notes.trim() ? `• Notas / talla / idea: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <section className="section customizer-band" id="fabricacion">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Fabricación a Medida</span>
          <h2 className="section-title">Diseña tu Joya Ideal</h2>
          <p className="section-lead">
            Elige lo esencial y crea lo eterno. Configura tu idea en tres pasos y nuestro taller en
            Medellín te asesorará directamente.
          </p>
        </div>

        <div className="customizer-card">
          <div>
            <div className="custom-step">
              <span className="custom-step-label">
                <Sparkles size={14} /> Paso 1 · Tipo de joya
              </span>
              <div className="option-grid">
                {JEWEL_TYPES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`option-chip ${type === item ? 'is-selected' : ''}`}
                    onClick={() => setType(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="custom-step">
              <span className="custom-step-label">
                <Sparkles size={14} /> Paso 2 · Tono de oro 18K
              </span>
              <div className="option-grid">
                {METALS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`option-chip ${metal === item ? 'is-selected' : ''}`}
                    onClick={() => setMetal(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="custom-step">
              <span className="custom-step-label">
                <Sparkles size={14} /> Paso 3 · Gema o acabado
              </span>
              <div className="option-grid">
                {STONES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`option-chip ${stone === item ? 'is-selected' : ''}`}
                    onClick={() => setStone(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="custom-summary">
            <h3>Tu Diseño Base</h3>
            <ul className="summary-list">
              <li>
                <span>Pieza</span>
                <strong>{type}</strong>
              </li>
              <li>
                <span>Metal</span>
                <strong>{metal}</strong>
              </li>
              <li>
                <span>Detalle</span>
                <strong>{stone}</strong>
              </li>
            </ul>

            <textarea
              className="summary-note"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Cuéntanos tu talla, grabado o referencia deseada (opcional)..."
              aria-label="Notas adicionales para tu joya personalizada"
            />

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noreferrer"
              className="btn-pill btn-pill-sage"
              style={{ width: '100%' }}
            >
              <WhatsAppLogo size={16} />
              Cotizar por WhatsApp
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
