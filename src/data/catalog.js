export const BRAND = {
  name: 'Plutón Joyería',
  tagline: 'La elegancia se esculpe en cada detalle. Porque cada pieza guarda una historia.',
  whatsappNumber: '573206658171',
  whatsappDisplay: '+57 320 665 8171',
  email: 'joyeriapluton@gmail.com',
  instagram: 'https://www.instagram.com/joyeriapluton',
  instagramHandle: '@joyeriapluton',
  tiktok: 'https://www.tiktok.com/@joyeriapluton',
  tiktokHandle: '@joyeriapluton',
  address: 'Cl. 52 #73-124 local 1186, Medellín – Colombia',
  hours: 'Lunes a Sábado · 10:00 a.m. – 6:30 p.m.',
  googlePlaceId: 'ChIJQxyEZQApRI4Rkcx79NcJb8Q',
  googleReviewsUrl: 'https://search.google.com/local/reviews?placeid=ChIJQxyEZQApRI4Rkcx79NcJb8Q',
  googleWriteReviewUrl:
    'https://search.google.com/local/writereview?placeid=ChIJQxyEZQApRI4Rkcx79NcJb8Q',
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatCOP(value) {
  if (!value) return 'Consultar precio';
  return (
    new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(value) + ' COP'
  );
}

export const CATEGORIES = ['Todos', 'Anillos', 'Cadenas', 'Aretes', 'Dijes', 'Pulsos'];

export const LOOKBOOK_TILES = [
  {
    id: 'esmeraldas',
    title: 'Anillos & Esmeraldas',
    tag: 'Alta Joyería 18K',
    category: 'Anillos',
    image: '/images/editorial/anillo-esmeraldas-editorial.webp',
    layout: 'tall',
  },
  {
    id: 'cadenas',
    title: 'Cadenas Italianas',
    tag: 'Oro Ley 750',
    category: 'Cadenas',
    image: '/images/editorial/cubana-roca.webp',
    layout: 'normal',
  },
  {
    id: 'eslabon',
    title: 'Diseño Contemporáneo',
    tag: 'Hecho en Medellín',
    category: 'Anillos',
    image: '/images/editorial/anillo-eslabon.webp',
    layout: 'normal',
  },
  {
    id: 'pulsos',
    title: 'Pulsos & Brazaletes',
    tag: 'Brillo Atemporal',
    category: 'Pulsos',
    image: '/images/editorial/pulsera-tenis.webp',
    layout: 'wide',
  },
];

export const PRODUCTS = [
  {
    id: 'collar-ouroboros',
    name: 'Collar Ouroboros 18K',
    category: 'Cadenas',
    price: null,
    ref: 'PLU-OUR-18K',
    specs: 'Oro Amarillo 18K • Fabricación a medida',
    badge: 'Pieza de Autor',
    image: '/images/editorial/collar-3d.png',
    description:
      'Dije escultórico de inspiración mitológica trabajado en oro de 18 kilates sobre cadena cubana. Disponible bajo pedido y personalizable en peso y acabado.',
  },
  {
    id: 'anillo-esmeraldas-dual',
    name: 'Anillo Esmeraldas Dual',
    category: 'Anillos',
    price: 6500000,
    ref: 'ANIES-010',
    specs: 'Oro 18K • Esmeraldas Colombianas • Talla 10',
    badge: 'Esmeralda Natural',
    image: '/images/products/anillo-esmeraldas-dual.webp',
    hoverImage: '/images/products/anillo-esmeraldas-dual-hover.webp',
    description:
      'Anillo abierto en oro 18K engastado con dos esmeraldas colombianas de corte esmeralda. Una pieza arquitectónica que combina pureza y carácter.',
  },
  {
    id: 'cadena-cubana-18k',
    name: 'Cadena Cubana 18K',
    category: 'Cadenas',
    price: null,
    ref: 'CADCU-18K',
    specs: 'Oro Amarillo 18K • 45 cm – 60 cm',
    badge: 'Clásico Plutón',
    image: '/images/editorial/cubana-roca.webp',
    description:
      'Cadena tejido cubano elaborada en oro de 18 kilates certificado. Acabado espejo con cierre reforzado, disponible en distintos gramajes y longitudes.',
  },
  {
    id: 'topos-diamante-3mm',
    name: 'Topos Diamante 3mm',
    category: 'Aretes',
    price: 1900000,
    ref: 'TOPDI00270',
    specs: 'Oro 18K • Diamante Natural • 3mm',
    badge: 'Diamante Natural',
    image: '/images/products/topos-diamante.webp',
    description:
      'Topos con diamante natural engastados en oro 18K. Un clásico imprescindible que ilumina el rostro con discreción y elegancia eterna.',
  },
  {
    id: 'dije-zafiro-oval',
    name: 'Dije Zafiro Oval',
    category: 'Dijes',
    price: 1429000,
    ref: 'DIJZA00160',
    specs: 'Oro Amarillo 18K • Zafiro Azul Natural',
    badge: 'Gema Natural',
    image: '/images/products/dije-zafiro.webp',
    description:
      'Dije de zafiro azul en corte ovalado engastado en oro amarillo 18K. Combina la profundidad del zafiro con el cálido reflejo del oro artesanal.',
  },
  {
    id: 'candongas-entorchadas',
    name: 'Candongas Entorchadas',
    category: 'Aretes',
    price: 990000,
    ref: 'CANEN00103',
    specs: 'Oro 18K • Acabado Entorchado • Gran Presencia',
    image: '/images/products/candongas-entorchadas.webp',
    hoverImage: '/images/products/candongas-entorchadas-hover.webp',
    description:
      'Candongas entorchadas grandes elaboradas en oro 18K. Su textura helicoidal captura la luz en cada movimiento con ligereza y porte.',
  },
  {
    id: 'pulsera-tenis-18k',
    name: 'Pulsera Tenis 18K',
    category: 'Pulsos',
    price: null,
    ref: 'PULTEN-18K',
    specs: 'Oro 18K • Engaste Continuo • Bajo Pedido',
    badge: 'Alta Joyería',
    image: '/images/editorial/pulsera-tenis.webp',
    description:
      'Brazalete tenis en oro 18K con línea continua de gemas de máximo brillo. Fabricada a medida con broche de doble seguridad.',
  },
  {
    id: 'anillo-eslabon-gc',
    name: 'Anillo Eslabón GC',
    category: 'Anillos',
    price: null,
    ref: 'ANIGC-18K',
    specs: 'Oro Amarillo 18K • Diseño Geométrico',
    image: '/images/editorial/anillo-eslabon.webp',
    description:
      'Anillo de inspiración eslabón en oro 18K. Líneas limpias y pulido a mano en nuestro taller de Medellín.',
  },
];

export const SERVICES = [
  {
    id: 'ultrasonido',
    name: 'Limpieza con Ultrasonido',
    price: 5000,
    icon: 'sparkles',
    description: 'Devuelve el brillo original a tus joyas sin maltratar el metal ni los engastes.',
  },
  {
    id: 'espectrometria',
    name: 'Espectrometría & Prueba de Oro',
    price: 15000,
    icon: 'shield',
    description: 'Verificación técnica y precisa de la pureza y composición de tus metales.',
  },
  {
    id: 'reparacion',
    name: 'Reparación y Soldadura Fina',
    price: 40000,
    icon: 'wrench',
    description: 'Restauración, soldadura de precisión y ajuste de engastes por joyeros expertos.',
  },
  {
    id: 'recorte',
    name: 'Recorte y Ajuste a Medida',
    price: 40000,
    icon: 'scissors',
    description: 'Ajuste exacto de cadenas, pulsos y anillos conservando la estética original.',
  },
];

export const GOOGLE_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Gabriel Gómez Amaya',
    initials: 'GG',
    date: 'Enero 2026',
    rating: 5,
    text: 'Excelente atención y acabados impecables. Se nota la calidad del oro 18K y el cuidado en cada detalle de la entrega.',
  },
  {
    id: 'rev-2',
    author: 'Sergio Buitrago Álvarez',
    initials: 'SB',
    date: 'Enero 2026',
    rating: 5,
    text: 'Muy buena asesoría desde el primer mensaje. Cumplieron exactamente con el diseño que pedí y el brillo de la pieza superó mis expectativas.',
  },
  {
    id: 'rev-3',
    author: 'Nathaly Giraldo',
    initials: 'NG',
    date: 'Diciembre 2025',
    rating: 5,
    text: 'Total confianza. Compré una joya personalizada y me acompañaron en todo el proceso. Recomendados al 100% en Medellín.',
  },
  {
    id: 'rev-4',
    author: 'David López Gómez',
    initials: 'DL',
    date: 'Enero 2026',
    rating: 5,
    text: 'Servicio súper transparente, piezas con certificación real y excelente atención en el local. Volvería a comprar sin dudarlo.',
  },
];
