import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

const LEGAL_DOCS = {
  privacy: {
    title: 'Política de Privacidad (Ley 1581)',
    version: 'Versión 1.0 · Vigencia: Dic 2026',
    paragraphs: [
      'Responsable: Plutón Joyería · Cl. 52 #73-124 local 1186, Medellín – Colombia · Correo: joyeriapluton@gmail.com · WhatsApp: +57 320 665 8171.',
      'Datos y finalidad: Recolectamos únicamente nombre, correo electrónico y fecha con la finalidad exclusiva de gestionar tus reservas y citas en tienda (principio de minimización; no solicitamos cédula ni datos sensibles).',
      'Derechos del titular (Ley 1581 de 2012 y Decreto 1377 de 2013): Puedes conocer, actualizar, rectificar, suprimir tus datos o revocar tu autorización escribiendo a joyeriapluton@gmail.com. Atendemos consultas en máximo 10 días hábiles y reclamos en máximo 15 días hábiles.',
      'Prueba del consentimiento: Cada reserva registra la versión de política aceptada (1.0), el correo del titular, la fecha/hora y la finalidad autorizada ("booking").',
    ],
  },
  cookies: {
    title: 'Política de Cookies y Almacenamiento',
    version: 'Versión 1.0 · Vigencia: Dic 2026',
    paragraphs: [
      'Este sitio utiliza únicamente almacenamiento estrictamente esencial en sessionStorage (pluton_session_token y pluton_session_user) para mantener tu sesión activa mientras realizas una reserva.',
      'El token se borra al cerrar la pestaña o al pulsar «Cerrar sesión». No utilizamos cookies publicitarias ni scripts de rastreo de terceros.',
    ],
  },
  terms: {
    title: 'Términos y Condiciones',
    version: 'Versión 1.0 · Vigencia: Dic 2026',
    paragraphs: [
      'Este sitio web funciona como catálogo visual, asesoría de fabricación personalizada y agenda de reservas en tienda para Plutón Joyería en Medellín. No realiza cobros ni procesa pagos en línea.',
      'Cada reserva permite apartar hasta 2 piezas por cita y queda sujeta a confirmación directa en nuestro local (Cl. 52 #73-124 local 1186).',
    ],
  },
};

export default function LegalModal({ docKey, onClose }) {
  const dialogRef = useRef(null);
  const doc = docKey ? LEGAL_DOCS[docKey] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (doc) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [doc]);

  if (!doc) {
    return <dialog ref={dialogRef} className="native-dialog" aria-hidden="true" />;
  }

  return (
    <dialog
      ref={dialogRef}
      className="native-dialog native-dialog--legal"
      aria-labelledby="legal-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="legal-dialog">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Cerrar">
          <X size={20} aria-hidden="true" />
        </button>
        <span className="eyebrow">{doc.version}</span>
        <h3 id="legal-modal-title">{doc.title}</h3>
        <div className="legal-body">
          {doc.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
    </dialog>
  );
}
