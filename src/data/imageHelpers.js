import manifest from './images.generated.json'

/**
 * Devuelve la información necesaria para mostrar una foto de `trabajos/`
 * (rutas optimizadas, dimensiones y color de fondo mientras carga).
 * Si la foto aún no se ha procesado con `npm run images`, devuelve
 * `{ placeholder: true }` para mostrar un placeholder identificado.
 */
export function getWorkImage(file) {
  const entry = manifest[file]
  if (!entry) return { placeholder: true }

  const base = `${import.meta.env.BASE_URL}images/works/${entry.slug}`
  const largest = entry.sizes[entry.sizes.length - 1]
  return {
    placeholder: false,
    src: `${base}-${entry.sizes.includes(800) ? 800 : largest}.webp`,
    srcSet: entry.sizes.map((w) => `${base}-${w}.webp ${w}w`).join(', '),
    largeSrc: `${base}-${largest}.webp`,
    width: entry.width,
    height: entry.height,
    color: entry.color,
  }
}

export const brand = {
  mark: `${import.meta.env.BASE_URL}images/brand/logo-mark.webp`,
  markSmall: `${import.meta.env.BASE_URL}images/brand/logo-mark-sm.webp`,
  full: `${import.meta.env.BASE_URL}images/brand/logo-full.webp`,
  wordmark: `${import.meta.env.BASE_URL}images/brand/logo-wordmark.webp`,
}
