# Plutón Joyería

Sitio web oficial en **React + Vite** para **Plutón Joyería** (Medellín, Colombia), enfocado en alta joyería artesanal en oro 18K certificado, gemas naturales, fabricación a medida y servicios de taller.

## Qué incluye el proyecto

- **Portada editorial y lookbook gráfico:** exhibición visual de las colecciones principales (Anillos & Esmeraldas, Cadenas Italianas, Diseño Contemporáneo y Pulsos).
- **Catálogo interactivo sin pasarela de pagos:** filtros por categoría, búsqueda rápida, cambio de vista en hover y modal de inspección con zoom y consulta directa por WhatsApp.
- **Diseña tu Joya (Fabricación a medida):** configurador guiado en 3 pasos (tipo de joya, tono de oro 18K y gema) que genera una cotización lista para enviar por WhatsApp.
- **Servicios de taller:** limpieza con ultrasonido, espectrometría y prueba de oro, reparación/soldadura fina y recorte a medida.
- **Reseñas de Google:** sección enlazada al perfil oficial de Plutón Joyería en Google.
- **Contacto directo:** punto físico en Medellín (`Cl. 52 #73-124 local 1186`), horarios, redes sociales y formulario conectado a WhatsApp.

## Tecnologías

- React 19 + Vite 6
- Lucide React (iconografía)
- CSS modular con design tokens (`src/styles/tokens.css` y `src/styles/global.css`)

## Ejecución local

```bash
npm install
npm run dev
```

## Compilación para producción (Vercel)

```bash
npm run build
```

Vercel detecta automáticamente **Vite** (`npm run build` → `dist`).

## Backend API (Java 21 + Spring Boot 3.4)

En la carpeta [`backend/`](./backend) se incluye una API REST con **arquitectura en capas (Layered Architecture)**, principios **SOLID** y enfoque **KISS**:

- `controller/` — Endpoints HTTP REST (`/api/v1/products`, `/api/v1/reviews`, `/api/v1/redirects/{slug}`, `/api/v1/inquiries`)
- `service/` — Interfaces e implementaciones de negocio
- `repository/` — Interfaces de acceso a datos e implementaciones en memoria (listas para cambiar a JPA/PostgreSQL)
- `client/` — Cliente HTTP para **Google Places API** (reseñas reales con fallback automático)
- `config/` y `exception/` — CORS configurable para Vercel y manejo centralizado de errores

### Ejecutar el backend localmente

```bash
cd backend
GOOGLE_PLACES_API_KEY=tu_api_key mvn spring-boot:run
```

Luego en el frontend crea `.env` a partir de [`.env.example`](./.env.example):

```env
VITE_API_URL=http://localhost:8080
```

Para desplegar el backend en **Render, Railway o Cloud Run**, usa el [`backend/Dockerfile`](./backend/Dockerfile) y configura `VITE_API_URL` en las variables de entorno de **Vercel**.

## Licencia

Todos los derechos reservados. Consulta el archivo [LICENSE](./LICENSE) para más detalles.
