import { BRAND, GOOGLE_REVIEWS, PRODUCTS, buildWhatsAppUrl } from '../data/catalog';

const DEFAULT_API_URL = 'https://coffee-practice.onrender.com';
const API_BASE = (import.meta.env.VITE_API_URL || DEFAULT_API_URL).replace(/\/$/, '');
const SERVICE_UNAVAILABLE_MSG =
  'En este momento no pudimos conectar con el servicio de reservas. Intenta nuevamente en unos segundos o escríbenos por WhatsApp.';

const SESSION_TOKEN_KEY = 'pluton_session_token';
const SESSION_USER_KEY = 'pluton_session_user';

export function getApiBase() {
  return API_BASE;
}

export function getStoredSession() {
  try {
    const token = sessionStorage.getItem(SESSION_TOKEN_KEY);
    const rawUser = sessionStorage.getItem(SESSION_USER_KEY);
    if (!token || !rawUser) return null;
    return { token, user: JSON.parse(rawUser) };
  } catch {
    return null;
  }
}

export function saveSession(token, user) {
  sessionStorage.setItem(SESSION_TOKEN_KEY, token);
  sessionStorage.setItem(SESSION_USER_KEY, JSON.stringify(user));
}

export function clearSession() {
  sessionStorage.removeItem(SESSION_TOKEN_KEY);
  sessionStorage.removeItem(SESSION_USER_KEY);
}

async function parseErrorMessage(response, fallback) {
  try {
    const body = await response.json();
    return body.message || fallback;
  } catch {
    return fallback;
  }
}

export async function registerAccount({ name, email, password, consentAccepted }) {
  try {
    const response = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, consentAccepted }),
    });

    if (!response.ok) {
      throw new Error(
        await parseErrorMessage(response, 'No pudimos crear tu cuenta. Revisa los datos e intenta de nuevo.')
      );
    }

    return await response.json();
  } catch (err) {
    if (err instanceof TypeError) {
      throw new Error(SERVICE_UNAVAILABLE_MSG);
    }
    throw err;
  }
}

export async function loginAccount({ email, password }) {
  try {
    const response = await fetch(`${API_BASE}/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      throw new Error(
        await parseErrorMessage(response, 'Correo o contraseña incorrectos. Verifica tus datos.')
      );
    }

    const data = await response.json();
    saveSession(data.access_token, { name: data.name, email: data.email });
    return data;
  } catch (err) {
    if (err instanceof TypeError) {
      throw new Error(SERVICE_UNAVAILABLE_MSG);
    }
    throw err;
  }
}

export async function loginWithGoogle({ idToken, consentAccepted }) {
  try {
    const response = await fetch(`${API_BASE}/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken, consentAccepted }),
    });

    if (!response.ok) {
      throw new Error(
        await parseErrorMessage(response, 'No pudimos completar el ingreso con Google. Intenta de nuevo.')
      );
    }

    const data = await response.json();
    saveSession(data.access_token, { name: data.name, email: data.email });
    return data;
  } catch (err) {
    if (err instanceof TypeError) {
      throw new Error(SERVICE_UNAVAILABLE_MSG);
    }
    throw err;
  }
}

export async function logoutAccount() {
  const session = getStoredSession();
  clearSession();
  if (!session?.token) return;

  try {
    await fetch(`${API_BASE}/logout`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${session.token}` },
    });
  } catch {
    // La sesión local ya quedó cerrada
  }
}

export async function createReservation(payload) {
  const session = getStoredSession();
  if (!session?.token) {
    throw new Error('Inicia sesión para poder confirmar tu reserva.');
  }

  try {
    const response = await fetch(`${API_BASE}/reservations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.token}`,
      },
      body: JSON.stringify({
        ...payload,
        policyVersion: '1.0',
      }),
    });

    if (!response.ok) {
      throw new Error(
        await parseErrorMessage(response, 'No pudimos registrar tu reserva. Intenta nuevamente.')
      );
    }

    return await response.json();
  } catch (err) {
    if (err instanceof TypeError) {
      throw new Error(SERVICE_UNAVAILABLE_MSG);
    }
    throw err;
  }
}

export async function fetchMyReservations() {
  if (!API_BASE) return [];
  const session = getStoredSession();
  if (!session?.token) return [];

  try {
    const response = await fetch(`${API_BASE}/reservations`, {
      headers: { Authorization: `Bearer ${session.token}` },
    });
    if (!response.ok) return [];
    return await response.json();
  } catch {
    return [];
  }
}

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
