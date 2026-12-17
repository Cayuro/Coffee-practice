/**
 * Valida los datos de una reserva en Plutón Joyería.
 * Devuelve null si es válida, o un mensaje de error claro en español.
 */
export function validateReservation({ customerName, item, date, quantity, consentAccepted }) {
  if (!customerName || !customerName.trim()) {
    return 'Escribe tu nombre para registrar la reserva.';
  }
  if (!item || !item.trim()) {
    return 'Selecciona una joya o cita del catálogo.';
  }
  if (!date || !date.trim()) {
    return 'Elige una fecha para tu visita o reserva.';
  }
  const qty = Number(quantity);
  if (!Number.isInteger(qty) || qty < 1) {
    return 'La cantidad debe ser al menos 1 pieza.';
  }
  if (qty > 2) {
    return 'Puedes reservar máximo 2 piezas por cita para garantizar disponibilidad.';
  }
  if (!consentAccepted) {
    return 'Debes aceptar la Política de Tratamiento de Datos (Ley 1581) antes de reservar.';
  }
  return null;
}
