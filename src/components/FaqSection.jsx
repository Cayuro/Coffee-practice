const FAQ_ITEMS = [
  {
    q: '¿Las joyas de Plutón Joyería son en oro 18K certificado?',
    a: 'Sí, todas nuestras piezas están elaboradas en oro 18K garantizado (Ley 750) con respaldo y pruebas de pureza en nuestro taller.',
  },
  {
    q: '¿Dónde está ubicado el local físico de Plutón Joyería?',
    a: 'Estamos en Cl. 52 #73-124 local 1186, Medellín, Colombia. Atendemos de lunes a sábado de 10:00 a.m. a 6:30 p.m.',
  },
  {
    q: '¿Se realizan pagos en línea en esta página?',
    a: 'No. El sitio te permite explorar el catálogo, configurar diseños personalizados y reservar tu cita en tienda sin cobros en línea.',
  },
  {
    q: '¿Cómo protegen mis datos personales al reservar?',
    a: 'Cumplimos la Ley 1581 de 2012: solo solicitamos los datos mínimos necesarios, nunca pedimos cédula y puedes ejercer tus derechos escribiendo a joyeriapluton@gmail.com.',
  },
];

export default function FaqSection() {
  return (
    <section className="section" id="preguntas-frecuentes">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Resolvemos tus Dudas</span>
          <h2 className="section-title">Preguntas Frecuentes</h2>
          <p className="section-lead">
            Información clave sobre garantía de oro 18K, ubicación en Medellín y reservas.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
