import { useEffect, useState } from 'react';
import { CalendarCheck, LogOut, ShieldCheck, UserPlus, LogIn, Eye, EyeOff } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import {
  createReservation,
  fetchMyReservations,
  getStoredSession,
  loginAccount,
  loginWithGoogle,
  logoutAccount,
  registerAccount,
} from '../services/api';
import { validateReservation } from '../utils/validation';
import GoogleSignInButton from './GoogleSignInButton';

const BOOKING_ITEMS = [
  ...PRODUCTS.map((p) => p.name),
  'Cita de fabricación personalizada',
  'Mantenimiento y limpieza en taller',
];

export default function ReservationSection({ onOpenLegal }) {
  const [session, setSession] = useState(() => getStoredSession());
  const [authTab, setAuthTab] = useState('register');
  const [showPassword, setShowPassword] = useState(false);
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    password: '',
    consentAccepted: false,
  });
  const [authStatus, setAuthStatus] = useState({ type: '', text: '' });
  const [authLoading, setAuthLoading] = useState(false);

  const [resForm, setResForm] = useState({
    customerName: session?.user?.name || '',
    item: BOOKING_ITEMS[0],
    date: '',
    quantity: 1,
    consentAccepted: false,
  });
  const [resStatus, setResStatus] = useState({ type: '', text: '' });
  const [resLoading, setResLoading] = useState(false);
  const [reservations, setReservations] = useState([]);

  // Solo consulta /reservations cuando existe una sesión autenticada
  useEffect(() => {
    if (!session?.token) {
      setReservations([]);
      return;
    }
    setResForm((prev) => ({
      ...prev,
      customerName: prev.customerName || session.user.name || '',
    }));
    fetchMyReservations().then(setReservations);
  }, [session]);

  const handleAuthSubmit = async (event) => {
    event.preventDefault();
    setAuthStatus({ type: '', text: '' });

    if (authTab === 'register' && !authForm.consentAccepted) {
      setAuthStatus({
        type: 'error',
        text: 'Debes aceptar la Política de Privacidad (Ley 1581) y los Términos y Condiciones antes de crear tu cuenta.',
      });
      return;
    }

    setAuthLoading(true);

    try {
      if (authTab === 'register') {
        const res = await registerAccount(authForm);
        setAuthStatus({
          type: 'success',
          text: res.message || 'Cuenta creada. Ahora inicia sesión para reservar.',
        });
        setAuthTab('login');
      } else {
        const data = await loginAccount({
          email: authForm.email,
          password: authForm.password,
        });
        const nextSession = {
          token: data.access_token,
          user: { name: data.name, email: data.email },
        };
        setSession(nextSession);
        setAuthForm({ name: '', email: '', password: '', consentAccepted: false });
        setShowPassword(false);
        setAuthStatus({ type: 'success', text: `Sesión iniciada como ${data.name}.` });
      }
    } catch (err) {
      setAuthStatus({ type: 'error', text: err.message });
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await logoutAccount();
    setSession(null);
    setReservations([]);
    setAuthStatus({ type: '', text: '' });
    setResStatus({ type: '', text: '' });
    setResForm({
      customerName: '',
      item: BOOKING_ITEMS[0],
      date: '',
      quantity: 1,
      consentAccepted: false,
    });
  };

  const handleGoogleCredential = async (idToken) => {
    setAuthStatus({ type: '', text: '' });
    if (authTab === 'register' && !authForm.consentAccepted) {
      setAuthStatus({
        type: 'error',
        text: 'Marca primero la casilla de Política de Privacidad (Ley 1581) para continuar con Google.',
      });
      return;
    }

    setAuthLoading(true);
    try {
      const data = await loginWithGoogle({ idToken, consentAccepted: true });
      setSession({
        token: data.access_token,
        user: { name: data.name, email: data.email },
      });
      setAuthStatus({ type: 'success', text: `Sesión iniciada con Google como ${data.name}.` });
    } catch (err) {
      setAuthStatus({ type: 'error', text: err.message });
    } finally {
      setAuthLoading(false);
    }
  };

  const handleReservationSubmit = async (event) => {
    event.preventDefault();
    setResStatus({ type: '', text: '' });

    const validationError = validateReservation(resForm);
    if (validationError) {
      setResStatus({ type: 'error', text: validationError });
      return;
    }

    setResLoading(true);
    try {
      const created = await createReservation({
        customerName: resForm.customerName.trim(),
        item: resForm.item,
        date: resForm.date,
        quantity: Number(resForm.quantity),
        consentAccepted: resForm.consentAccepted,
      });

      setReservations((prev) => [created, ...prev]);
      setResStatus({
        type: 'success',
        text: `Reserva confirmada (${created.id}): ${created.quantity} × ${created.item} para el ${created.date}.`,
      });
      setResForm((prev) => ({ ...prev, date: '', quantity: 1, consentAccepted: false }));
    } catch (err) {
      setResStatus({ type: 'error', text: err.message });
    } finally {
      setResLoading(false);
    }
  };

  return (
    <section className="section customizer-band" id="reservas">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Citas & Apartado en Tienda</span>
          <h2 className="section-title">Crea tu Cuenta y Reserva</h2>
          <p className="section-lead">
            Crea tu cuenta, inicia sesión y aparta tu cita en nuestro local de Medellín (máximo 2
            piezas por reserva) con atención personalizada.
          </p>
        </div>

        <div className="booking-grid">
          {/* Panel de Cuenta / Sesión */}
          <div className="booking-card">
            {session ? (
              <div className="session-active-box">
                <span className="eyebrow" style={{ marginBottom: '0.25rem' }}>
                  Sesión Activa
                </span>
                <h3>{session.user.name}</h3>
                <p className="section-lead" style={{ fontSize: '0.92rem' }}>
                  {session.user.email}
                </p>
                <p className="session-note">
                  <ShieldCheck size={16} aria-hidden="true" /> Tu sesión permanece activa mientras
                  navegas en esta pestaña. Puedes cerrarla en cualquier momento.
                </p>

                <button
                  type="button"
                  className="btn-pill btn-pill-outline"
                  onClick={handleLogout}
                  style={{ marginTop: '0.75rem' }}
                >
                  <LogOut size={16} aria-hidden="true" />
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <>
                <div className="auth-tabs" role="group" aria-label="Acceso de cliente">
                  <button
                    type="button"
                    aria-pressed={authTab === 'register'}
                    className={`filter-pill ${authTab === 'register' ? 'is-active' : ''}`}
                    onClick={() => {
                      setAuthTab('register');
                      setAuthStatus({ type: '', text: '' });
                    }}
                  >
                    <UserPlus size={14} aria-hidden="true" /> Crear cuenta
                  </button>
                  <button
                    type="button"
                    aria-pressed={authTab === 'login'}
                    className={`filter-pill ${authTab === 'login' ? 'is-active' : ''}`}
                    onClick={() => {
                      setAuthTab('login');
                      setAuthStatus({ type: '', text: '' });
                    }}
                  >
                    <LogIn size={14} aria-hidden="true" /> Iniciar sesión
                  </button>
                </div>

                <form onSubmit={handleAuthSubmit}>
                  {authTab === 'register' && (
                    <div className="form-field">
                      <label htmlFor="auth-name">Nombre completo</label>
                      <input
                        id="auth-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={authForm.name}
                        onChange={(e) => setAuthForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Ej. Laura Gómez"
                      />
                    </div>
                  )}

                  <div className="form-field">
                    <label htmlFor="auth-email">Correo electrónico</label>
                    <input
                      id="auth-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={authForm.email}
                      onChange={(e) => setAuthForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="correo@ejemplo.com"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="auth-password">Contraseña (mín. 6 caracteres)</label>
                    <div className="password-field-wrap">
                      <input
                        id="auth-password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        autoComplete={authTab === 'register' ? 'new-password' : 'current-password'}
                        value={authForm.password}
                        onChange={(e) => setAuthForm((p) => ({ ...p, password: e.target.value }))}
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        className="password-toggle-btn"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                        aria-pressed={showPassword}
                      >
                        {showPassword ? (
                          <EyeOff size={18} aria-hidden="true" />
                        ) : (
                          <Eye size={18} aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  {authTab === 'register' && (
                    <label className="consent-check" htmlFor="auth-consent">
                      <input
                        id="auth-consent"
                        type="checkbox"
                        checked={authForm.consentAccepted}
                        onChange={(e) =>
                          setAuthForm((p) => ({ ...p, consentAccepted: e.target.checked }))
                        }
                      />
                      <span>
                        Autorizo el tratamiento de mis datos personales según la{' '}
                        <button
                          type="button"
                          className="inline-legal-link"
                          onClick={() => onOpenLegal('privacy')}
                        >
                          Política de Privacidad (Ley 1581)
                        </button>{' '}
                        y acepto los{' '}
                        <button
                          type="button"
                          className="inline-legal-link"
                          onClick={() => onOpenLegal('terms')}
                        >
                          Términos y Condiciones
                        </button>
                        .
                      </span>
                    </label>
                  )}

                  <button
                    type="submit"
                    className="btn-pill btn-pill-primary"
                    disabled={authLoading}
                    style={{ width: '100%' }}
                  >
                    {authLoading
                      ? 'Procesando...'
                      : authTab === 'register'
                        ? 'Crear cuenta'
                        : 'Iniciar sesión'}
                  </button>

                  {authStatus.text && (
                    <p
                      className={`form-feedback ${
                        authStatus.type === 'error' ? 'form-feedback--error' : ''
                      }`}
                      role="status"
                    >
                      {authStatus.text}
                    </p>
                  )}

                  <GoogleSignInButton
                    onCredential={handleGoogleCredential}
                    disabled={authLoading}
                  />
                </form>
              </>
            )}
          </div>

          {/* Panel de Formulario de Reserva */}
          <div className="booking-card">
            <h3 className="booking-subtitle">
              <CalendarCheck size={18} aria-hidden="true" /> Nueva Reserva
            </h3>

            <form onSubmit={handleReservationSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="res-name">Nombre para la reserva</label>
                <input
                  id="res-name"
                  type="text"
                  value={resForm.customerName}
                  onChange={(e) => setResForm((p) => ({ ...p, customerName: e.target.value }))}
                  placeholder="Tu nombre"
                  disabled={!session}
                />
              </div>

              <div className="form-field">
                <label htmlFor="res-item">Pieza o servicio a reservar</label>
                <select
                  id="res-item"
                  value={resForm.item}
                  onChange={(e) => setResForm((p) => ({ ...p, item: e.target.value }))}
                  disabled={!session}
                >
                  {BOOKING_ITEMS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="res-date">Fecha de visita</label>
                  <input
                    id="res-date"
                    type="date"
                    value={resForm.date}
                    onChange={(e) => setResForm((p) => ({ ...p, date: e.target.value }))}
                    disabled={!session}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="res-qty">Cantidad (máx. 2)</label>
                  <input
                    id="res-qty"
                    type="number"
                    min={1}
                    max={5}
                    value={resForm.quantity}
                    onChange={(e) => setResForm((p) => ({ ...p, quantity: e.target.value }))}
                    disabled={!session}
                  />
                </div>
              </div>

              <label className="consent-check" htmlFor="res-consent">
                <input
                  id="res-consent"
                  type="checkbox"
                  checked={resForm.consentAccepted}
                  onChange={(e) =>
                    setResForm((p) => ({ ...p, consentAccepted: e.target.checked }))
                  }
                  disabled={!session}
                />
                <span>
                  Autorizo el tratamiento de mis datos personales únicamente para gestionar esta
                  reserva, según la{' '}
                  <button
                    type="button"
                    className="inline-legal-link"
                    onClick={() => onOpenLegal('privacy')}
                  >
                    Política de Privacidad (Ley 1581)
                  </button>{' '}
                  y los{' '}
                  <button
                    type="button"
                    className="inline-legal-link"
                    onClick={() => onOpenLegal('terms')}
                  >
                    Términos y Condiciones
                  </button>
                  .
                </span>
              </label>

              <button
                type="submit"
                className="btn-pill btn-pill-primary"
                disabled={!session || resLoading}
                style={{ width: '100%' }}
              >
                {!session
                  ? 'Inicia sesión para reservar'
                  : resLoading
                    ? 'Enviando reserva...'
                    : 'Confirmar Reserva'}
              </button>

              {resStatus.text && (
                <p
                  className={`form-feedback ${
                    resStatus.type === 'error' ? 'form-feedback--error' : ''
                  }`}
                  role="status"
                >
                  {resStatus.text}
                </p>
              )}
            </form>

            {reservations.length > 0 && (
              <div className="reservations-list">
                <h4>Tus reservas registradas</h4>
                <ul>
                  {reservations.map((r) => (
                    <li key={r.id}>
                      <strong>{r.item}</strong> · {r.quantity} ud. · {r.date}{' '}
                      <span className="res-badge">{r.id}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
