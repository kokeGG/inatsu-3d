# INATSU — Sitio web

Landing page de INATSU (impresiones 3D), hecha con React + Vite, CSS Modules, Framer Motion y Lucide.

## Comandos

```bash
npm install        # instalar dependencias (una sola vez)
npm run dev        # servidor de desarrollo → http://localhost:5173
npm run build      # versión final optimizada en dist/
npm run preview    # ver la versión final localmente
npm run images     # optimizar fotos de trabajos/ y el logo de logo/
```

> Requiere Node 20 o superior.

## Editar contenido (sin tocar componentes)

| Qué | Dónde |
| --- | --- |
| WhatsApp, Instagram y otras redes, mensajes predefinidos, menú | `src/config/site.js` |
| Trabajos de la galería | `src/data/works.js` |
| Categorías de los filtros | `src/data/categories.js` |
| Fotos del collage de "Sobre INATSU" | `COLLAGE` en `src/components/About/About.jsx` |

### Agregar un trabajo nuevo

1. Copia la foto a la carpeta `trabajos/`.
2. Ejecuta `npm run images`.
3. Agrega un objeto en `src/data/works.js` con el nombre exacto del archivo en `images[].file`.

Si un trabajo apunta a una foto que no existe, se muestra un placeholder marcado como
"Fotografía próximamente".

### Cambiar el logotipo

Reemplaza el archivo de `logo/` y ejecuta `npm run images`.

## Estructura

```
src/
  config/site.js            datos de contacto y navegación
  data/                     trabajos, categorías, helpers de imágenes
  hooks/                    scroll lock, sección activa, reduced motion
  components/
    Navbar  Hero  SakuraAnimation  Portfolio  ProductCard  ProductModal
    About  CustomRequest  Contact  Footer
    ui/                     Button, Reveal, SectionHeading, WorkImage, íconos
scripts/optimize-images.mjs genera WebP responsive en public/images/
```

## Pétalos de sakura

`src/components/SakuraAnimation/SakuraAnimation.jsx` — canvas fijo detrás del contenido
(`pointer-events: none`). Ajusta cantidad en `petalCount()`, colores en `COLORS` y opacidad
general en el `.module.css`. Se detiene con `prefers-reduced-motion` y cuando la pestaña no es visible.


## Para subir cambios
npm run build && firebase deploy --only hosting --project inatsu-3d --account kokehr99@gmail.com

