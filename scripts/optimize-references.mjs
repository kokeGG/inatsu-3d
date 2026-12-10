/**
 * Censura y optimiza las capturas de `referencias/` (conversaciones con clientes).
 *
 * Uso:  npm run images   (se ejecuta junto con la optimización de trabajos)
 *
 * - Las capturas ORIGINALES viven en `referencias/` (fuera de `public/` y
 *   excluidas de git) porque contienen datos personales.
 * - Cada región listada en `REDACT` se difumina por completo antes de exportar.
 *   Las coordenadas son en píxeles sobre la imagen original: { x, y, w, h }.
 * - Se exporta a `public/images/references/<slug>-<ancho>.webp` y se genera
 *   `src/data/references.generated.json`.
 *
 * Al agregar una captura nueva, añade aquí sus regiones sensibles (nombre del
 * contacto, número de teléfono, fotos de perfil…). Si una captura no tiene
 * entrada en REDACT, el script se detiene para no publicarla sin revisar.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

/** Mismo algoritmo que `slugify` en optimize-images.mjs (no se importa porque ese script se ejecuta al cargarse). */
const slugify = (name) =>
  name
    .replace(/\.[^.]+$/, '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const IN = path.join(root, 'referencias')
const OUT = path.join(root, 'public/images/references')
const MANIFEST = path.join(root, 'src/data/references.generated.json')

const WIDTHS = [480, 800]
const IMAGE_EXT = /\.(jpe?g|png|webp)$/i

/** Regiones a censurar por archivo. Lista vacía = revisada, sin datos sensibles. */
const REDACT = {
  'WhatsApp Image 2026-12-09 at 11.04.10 PM.jpeg': [
    { x: 100, y: 14, w: 300, h: 104 }, // foto de perfil + nombre del contacto
  ],
  'WhatsApp Image 2026-12-09 at 11.06.40 PM.jpeg': [
    { x: 100, y: 14, w: 420, h: 100 }, // foto de perfil + número de teléfono
  ],
  'WhatsApp Image 2026-12-09 at 11.07.35 PM.jpeg': [
    { x: 100, y: 90, w: 510, h: 86 }, // foto + nombre del contacto
    { x: 14, y: 645, w: 76, h: 76 }, // foto de perfil en el chat
    { x: 14, y: 866, w: 76, h: 76 }, // foto de perfil en el chat
    { x: 116, y: 732, w: 90, h: 46 }, // nombre del contacto
  ],
  'WhatsApp Image 2026-12-09 at 11.08.02 PM.jpeg': [
    { x: 100, y: 14, w: 270, h: 96 }, // foto de perfil + nombre del contacto
  ],
}

/** Pixela y difumina una región hasta hacerla ilegible. */
async function redactedPatch(src, { x, y, w, h }) {
  const tiny = await sharp(src)
    .extract({ left: x, top: y, width: w, height: h })
    .resize(Math.max(1, Math.round(w / 24)), Math.max(1, Math.round(h / 24)))
    .toBuffer()
  return sharp(tiny).resize(w, h, { kernel: 'nearest' }).blur(12).toBuffer()
}

await fs.mkdir(OUT, { recursive: true })
const files = (await fs.readdir(IN).catch(() => [])).filter((f) => IMAGE_EXT.test(f) && !f.startsWith('.'))
const manifest = {}

for (const file of files) {
  const regions = REDACT[file]
  if (!regions) {
    throw new Error(`"${file}" no tiene regiones en REDACT (scripts/optimize-references.mjs). Revísala antes de publicarla.`)
  }
  const src = path.join(IN, file)
  const { width, height } = await sharp(src).metadata()
  const patches = await Promise.all(
    regions.map(async (r) => ({ input: await redactedPatch(src, r), left: r.x, top: r.y })),
  )
  const clean = await sharp(src).composite(patches).png().toBuffer()
  const { dominant } = await sharp(clean).stats()

  const slug = slugify(file)
  const sizes = []
  for (const w of WIDTHS) {
    const target = Math.min(w, width)
    if (sizes.includes(target)) continue
    sizes.push(target)
    await sharp(clean)
      .resize({ width: target })
      .webp({ quality: 82 })
      .toFile(path.join(OUT, `${slug}-${target}.webp`))
  }
  manifest[file] = {
    slug,
    width,
    height,
    color: '#' + [dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, '0')).join(''),
    sizes,
  }
  console.log(`✓ ${file} → ${slug} (${regions.length} regiones censuradas)`)
}

await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log(`\nReferencias: ${path.relative(root, MANIFEST)} (${files.length} capturas)`)
