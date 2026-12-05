import { useState } from 'react'
import { getWorkImage, brand } from '../../data/imageHelpers'
import styles from './WorkImage.module.css'

/**
 * Fotografía optimizada de un trabajo.
 * - Carga diferida + srcset responsive.
 * - Muestra el color promedio de la foto mientras carga.
 * - Si la foto no existe, muestra un placeholder claramente identificado.
 */
export function WorkImage({ image, sizes = '100vw', fit = 'cover', eager = false, className = '', large = false }) {
  const info = getWorkImage(image.file)
  const [loaded, setLoaded] = useState(false)

  if (info.placeholder) {
    return (
      <div className={`${styles.frame} ${styles.placeholder} ${className}`} role="img" aria-label="Fotografía próximamente">
        <img src={brand.markSmall} alt="" className={styles.phMark} />
        <span className={styles.phText}>Fotografía próximamente</span>
        <span className={styles.phBadge}>Placeholder</span>
      </div>
    )
  }

  return (
    <div className={`${styles.frame} ${className}`} style={{ backgroundColor: info.color }}>
      <img
        src={large ? info.largeSrc : info.src}
        srcSet={info.srcSet}
        sizes={sizes}
        width={info.width}
        height={info.height}
        alt={image.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable="false"
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el?.complete && el.naturalWidth && !loaded) setLoaded(true)
        }}
        className={`${styles.img} ${loaded ? styles.loaded : ''}`}
        style={{ objectFit: fit, objectPosition: fit === 'cover' ? image.focus ?? '50% 50%' : undefined }}
      />
    </div>
  )
}
