# Plutón Joyería

Publicada: https://TU-PROYECTO.vercel.app *(reemplazar por tu URL final de Vercel)*  
API Backend (Render): https://TU-SERVICIO.onrender.com *(configurada en `VITE_API_URL`)*

Sitio web en **React + Vite** con backend en **Java 21 + Spring Boot 3.4** (arquitectura en capas, SOLID y KISS) para **Plutón Joyería** (`Cl. 52 #73-124 local 1186, Medellín`).

## Tarea completa con sesión (criterio 2)
1. Ir a **Reservas** → **Crear cuenta** (`POST /register` → `201`).
2. **Iniciar sesión** (`POST /token` → `200`, guarda el token en `sessionStorage`, nunca en `localStorage` ni en el código).
3. Elegir una joya/cita, fecha y cantidad (máximo 2 piezas), marcar la casilla de autorización **Ley 1581** y confirmar (`POST /reservations` con `Authorization: Bearer <token>` → `201`).
4. Ver el mensaje de confirmación con referencia `RES-...` sin errores en la consola.

## Una decisión
Elegí separar la validación de reservas en una función pura pequeña (`validateReservation` en `src/utils/validation.js`, expuesta en `window.validateReservation`) y guardar el token únicamente en `sessionStorage` porque permite probar las reglas de negocio directamente en consola (devuelve `null` con 2 piezas y un mensaje claro con 3), mantiene el componente desacoplado de la validación y garantiza que la sesión se limpie al cerrar la pestaña sin filtrar credenciales en el repositorio.

## Qué falta
- Conectar la capa `repository/` de Spring Boot a PostgreSQL persistente (actualmente usa repositorios en memoria detrás de interfaces `ProductRepository`, `UserRepository` y `ReservationRepository`, listos para intercambiar por Spring Data JPA sin tocar controladores ni servicios).
- Reemplazar las URLs de ejemplo arriba por los dominios finales asignados por Vercel y Render tras el despliegue.

## Protección de datos (Ley 1581 de 2012)
- Documentos versionados en [`legal/privacy.md`](./legal/privacy.md), [`legal/cookies.md`](./legal/cookies.md) y [`legal/terms.md`](./legal/terms.md) y accesibles desde el footer y el formulario de reservas.
- Minimización de datos (solo nombre, correo y fecha), casilla sin premarcar y registro de evidencia de consentimiento (`policyVersion: "1.0"`, `acceptedAt`, `purposes: ["booking"]`).

## Ejecución local

Frontend:
```bash
npm install
npm run dev
```

Backend:
```bash
cd backend
mvn spring-boot:run
```

## Licencia
Todos los derechos reservados. Consulta [LICENSE](./LICENSE).
