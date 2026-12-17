import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import App from './App.jsx';
import { validateReservation } from './utils/validation';

// Expuesta para pruebas rápidas en consola (DevTools) durante la sustentación
window.validateReservation = validateReservation;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
