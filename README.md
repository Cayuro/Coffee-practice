# Plutón Joyería — React + Vite + Three.js

Sitio web gráfico e interactivo para **Plutón Joyería** (Medellín, Colombia), construido con la estética principal de **Plutón** (obsidiana, oro champaña `#B69F83`, marfil cálido y tipografía editorial) combinada con la interactividad y refinamiento UI de **Bracarli** (botones píldora, cambio de imagen en hover, visor con zoom y diseño espacioso).

Incluye:
- **Collar 3D interactivo con dije de caballo** (`InteractiveNecklace3D.jsx` en Three.js): el dije tiene física de peso/péndulo real que persigue el cursor y reacciona a clics.
- **Soporte automático para tu modelo de Meshy (`https://www.meshy.ai/s/C3wBG6`):** si descargas el archivo `.glb` desde Meshy y lo guardas como `public/models/caballo.glb`, el visor 3D lo carga automáticamente colgado de la cadena de oro 18K. Si no existe el archivo, muestra el dije escultórico 3D procedural de caballo.
- **Catálogo curado + Lookbook gráfico** (sin pasarelas de pago).
- **Diseña tu Joya** (selector guiado de fabricación a medida conectado a WhatsApp).
- **Reseñas de Google** conectadas al Place ID real de Plutón Joyería (`ChIJQxyEZQApRI4Rkcx79NcJb8Q`).

## Cómo ejecutarlo localmente

```bash
npm install
npm run dev
```

## Despliegue en Vercel

Vercel detecta automáticamente **Vite** (`npm run build` → `dist`).
