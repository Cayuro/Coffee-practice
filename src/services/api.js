import { BRAND, GOOGLE_REVIEWS, PRODUCTS, buildWhatsAppUrl } from '../data/catalog';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export function getRedirectUrl(slug, message) {
  if (API_BASE) {
    const params = message ? `?message=${encodeURIComponent(message)}` : '';
    return `${API_BASE}/api/v1/redirects/${encodeURIComponent(slug)}${params}`;
  }

  const fallbackMap = {
    whatsapp: buildWhatsAppUrl(message || 'Hola Plutón Joyería, necesito asesoría.'),
    instagram: BRAND.instagram,
    tiktok: BRAND.tiktok,
    'google-reviews': BRAND.googleReviewsUrl,
    'write-review': BRAND.googleWriteReviewUrl,
  };
  return fallbackMap[slug] || '#';
}

export async function fetchProducts(category, query) {
  if (!API_BASE) return PRODUCTS;

  try {
    const params = new URLSearchParams();
    if (category && category !== 'Todos') params.set('category', category);
    if (query && query.trim()) params.set('q', query.trim());

    const qs = params.toString() ? `?${params.toString()}` : '';
    const response = await fetch(`${API_BASE}/api/v1/products${qs}`);
    if (!response.ok) throw new Error('Error consultando productos');
    return await response.json();
  } catch {
    return PRODUCTS;
  }
}

export async function fetchGoogleReviews() {
  const fallback = {
    source: 'local',
    rating: 5.0,
    totalReviews: GOOGLE_REVIEWS.length,
    googleReviewsUrl: BRAND.googleReviewsUrl,
    googleWriteReviewUrl: BRAND.googleWriteReviewUrl,
    reviews: GOOGLE_REVIEWS,
  };

  if (!API_BASE) return fallback;

  try {
    const response = await fetch(`${API_BASE}/api/v1/reviews`);
    if (!response.ok) throw new Error('Error consultando reseñas');
    return await response.json();
  } catch {
    return fallback;
  }
}

export async function submitInquiry(payload) {
  const localMessage = [
    `Hola Plutón Joyería, soy ${payload.name}.`,
    payload.phone ? `Teléfono: ${payload.phone}` : null,
    `Motivo: ${payload.topic}`,
    `Mensaje: ${payload.message}`,
  ]
    .filter(Boolean)
    .join('\n');

  if (!API_BASE) {
    return {
      referenceId: null,
      status: 'LOCAL',
      whatsappRedirectUrl: buildWhatsAppUrl(localMessage),
    };
  }

  try {
    const response = await fetch(`${API_BASE}/api/v1/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Error enviando consulta');
    return await response.json();
  } catch {
    return {
      referenceId: null,
      status: 'LOCAL',
      whatsappRedirectUrl: buildWhatsAppUrl(localMessage),
    };
  }
}
