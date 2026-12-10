import manifest from './references.generated.json'

/**
 * Referencias: capturas de conversaciones con clientes.
 *
 * ── Cómo agregar una referencia ─────────────────────────────────────────────
 * 1. Copia la captura a la carpeta `referencias/` (raíz del proyecto, NO a public/).
 * 2. En `scripts/optimize-references.mjs` agrega en REDACT las regiones con datos
 *    personales (nombre, teléfono, fotos de perfil) para que se censuren.
 * 3. Ejecuta `npm run images` y revisa el resultado en public/images/references/.
 * 4. Agrega aquí un objeto con el nombre EXACTO del archivo.
 */
export const references = [
  {
    file: 'WhatsApp Image 2026-12-09 at 11.04.10 PM.jpeg',
    caption: 'Estatua griega',
    alt: 'Conversación de WhatsApp: el cliente comparte la estatua impresa junto a su colección y escribe "Me encantó, muchas gracias".',
  },
  {
    file: 'WhatsApp Image 2026-12-09 at 11.07.35 PM.jpeg',
    caption: 'Pedido por Marketplace',
    alt: 'Conversación de Messenger: el cliente escribe "Me encantó, gracias" y pide llaveros pequeños.',
  },
  {
    file: 'WhatsApp Image 2026-12-09 at 11.08.02 PM.jpeg',
    caption: 'Regalo para un evento',
    alt: 'Conversación de WhatsApp: la clienta escribe "Gracias hermosa, está muy lindo".',
  },
  {
    file: 'WhatsApp Image 2026-12-09 at 11.06.40 PM.jpeg',
    caption: 'Máscara a medida',
    alt: 'Conversación de WhatsApp: el cliente comenta que la máscara se ve muy bien y la usará como prototipo.',
  },
]
  .filter((r) => manifest[r.file])
  .map((r) => {
    const { slug, sizes, width, height, color } = manifest[r.file]
    const base = `${import.meta.env.BASE_URL}images/references/${slug}`
    return {
      ...r,
      width,
      height,
      color,
      src: `${base}-${sizes[0]}.webp`,
      srcSet: sizes.map((w) => `${base}-${w}.webp ${w}w`).join(', '),
      largeSrc: `${base}-${sizes[sizes.length - 1]}.webp`,
    }
  })
