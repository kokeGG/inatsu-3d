/**
 * Optimiza las fotografías de `trabajos/` y el logotipo de `logo/`.
 *
 * Uso:  npm run images
 *
 * - Cada foto de `trabajos/` se convierte a WebP en varios anchos y se guarda en
 *   `public/images/works/<slug>-<ancho>.webp`.
 * - Se genera `src/data/images.generated.json` con dimensiones y color promedio
 *   de cada foto (lo usa la galería para reservar espacio y mostrar un fondo
 *   mientras carga). No edites ese archivo a mano.
 * - El logotipo se exporta completo (con texto) y como "marca" (sólo el lobo).
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const WORKS_IN = path.join(root, 'trabajos')
const LOGO_IN = path.join(root, 'logo')
const WORKS_OUT = path.join(root, 'public/images/works')
const BRAND_OUT = path.join(root, 'public/images/brand')
const MANIFEST = path.join(root, 'src/data/images.generated.json')

const WIDTHS = [480, 800, 1280]
const IMAGE_EXT = /\.(jpe?g|png|webp|heic|avif)$/i

/** Mismo algoritmo que `slugify` en src/data/imageHelpers.js */
export function slugify(name) {
  return name
    .replace(/\.[^.]+$/, '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const toHex = ({ r, g, b }) =>
  '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')

async function processWorks() {
  await fs.mkdir(WORKS_OUT, { recursive: true })
  const files = (await fs.readdir(WORKS_IN)).filter((f) => IMAGE_EXT.test(f) && !f.startsWith('.'))
  const manifest = {}

  for (const file of files) {
    const slug = slugify(file)
    const input = sharp(path.join(WORKS_IN, file)).rotate() // respeta orientación EXIF
    const meta = await input.metadata()
    const { dominant } = await input.clone().stats()
    const width = meta.autoOrient?.width ?? meta.width
    const height = meta.autoOrient?.height ?? meta.height

    const sizes = []
    for (const w of WIDTHS) {
      const target = Math.min(w, width)
      if (sizes.includes(target)) continue
      sizes.push(target)
      await input
        .clone()
        .resize({ width: target, withoutEnlargement: true })
        .webp({ quality: 80, effort: 5 })
        .toFile(path.join(WORKS_OUT, `${slug}-${target}.webp`))
    }

    manifest[file] = { slug, width, height, color: toHex(dominant), sizes }
    console.log(`✓ ${file} → ${slug} [${sizes.join(', ')}]`)
  }

  await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
  console.log(`\nManifest: ${path.relative(root, MANIFEST)} (${files.length} imágenes)`)
}

async function processLogo() {
  await fs.mkdir(BRAND_OUT, { recursive: true })
  const file = (await fs.readdir(LOGO_IN)).find((f) => IMAGE_EXT.test(f) && !f.startsWith('.'))
  if (!file) return console.warn('No se encontró logotipo en logo/')
  const src = path.join(LOGO_IN, file)
  const { width, height } = await sharp(src).metadata()

  // Logo completo (lobo + texto INATSU)
  const full = sharp(src).trim({ threshold: 10 })
  await full.clone().resize({ width: 900 }).webp({ quality: 90 }).toFile(path.join(BRAND_OUT, 'logo-full.webp'))
  await full.clone().resize({ width: 900 }).png({ compressionLevel: 9 }).toFile(path.join(BRAND_OUT, 'logo-full.png'))

  // Marca: sólo la cabeza del lobo (el texto empieza ~82% de la altura)
  const markHeight = Math.round(height * 0.822)
  const markBuffer = await sharp(src)
    .extract({ left: 0, top: 0, width, height: markHeight })
    .png()
    .toBuffer()
  const mark = sharp(markBuffer).trim({ threshold: 10 })
  await mark.clone().resize({ width: 1000 }).webp({ quality: 90 }).toFile(path.join(BRAND_OUT, 'logo-mark.webp'))
  await mark.clone().resize({ width: 1000 }).png({ compressionLevel: 9 }).toFile(path.join(BRAND_OUT, 'logo-mark.png'))
  await mark.clone().resize({ width: 160 }).webp({ quality: 90 }).toFile(path.join(BRAND_OUT, 'logo-mark-sm.webp'))

  // Wordmark: sólo el texto INATSU (parte inferior del logo)
  const wordTop = Math.round(height * 0.826)
  const word = sharp(
    await sharp(src).extract({ left: 0, top: wordTop, width, height: height - wordTop }).png().toBuffer(),
  ).trim({ threshold: 10 })
  await word.clone().resize({ width: 900 }).webp({ quality: 90 }).toFile(path.join(BRAND_OUT, 'logo-wordmark.webp'))
  await word.clone().resize({ width: 900 }).png({ compressionLevel: 9 }).toFile(path.join(BRAND_OUT, 'logo-wordmark.png'))

  // Iconos
  const square = (size) =>
    sharp(markBuffer)
      .trim({ threshold: 10 })
      .resize(size, size, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
  await square(64).png().toFile(path.join(root, 'public/favicon.png'))
  await sharp(markBuffer)
    .trim({ threshold: 10 })
    .resize(150, 150, { fit: 'contain', background: '#ffffff' })
    .extend({ top: 15, bottom: 15, left: 15, right: 15, background: '#ffffff' })
    .png()
    .toFile(path.join(root, 'public/apple-touch-icon.png'))

  console.log('✓ Logotipo exportado en public/images/brand/')
}

await processLogo()
await processWorks()
