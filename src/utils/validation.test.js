import { describe, expect, it } from 'vitest';
import { validateReservation } from './validation';

describe('validateReservation', () => {
  const validPayload = {
    customerName: 'Laura Gómez',
    item: 'Anillo Esmeraldas Dual',
    date: '2026-12-28',
    quantity: 2,
    consentAccepted: true,
  };

  it('devuelve null para una reserva válida', () => {
    expect(validateReservation(validPayload)).toBeNull();
  });

  it('rechaza reservas con más de 2 piezas', () => {
    expect(validateReservation({ ...validPayload, quantity: 3 })).toContain('máximo 2');
  });

  it('rechaza reservas sin nombre', () => {
    expect(validateReservation({ ...validPayload, customerName: '   ' })).toContain('nombre');
  });

  it('exige aceptación de Ley 1581', () => {
    expect(validateReservation({ ...validPayload, consentAccepted: false })).toContain('Ley 1581');
  });
});
