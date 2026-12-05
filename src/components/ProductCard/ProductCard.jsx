import { Images, Maximize2 } from 'lucide-react'
import { categoryLabel } from '../../data/categories'
import { WorkImage } from '../ui/WorkImage'
import styles from './ProductCard.module.css'

/** Tarjeta de un trabajo en la galería. Abre la vista ampliada al seleccionarla. */
export function ProductCard({ work, wide = false, onOpen }) {
  const cover = work.images[0]
  const photoCount = work.images.length

  return (
    <article className={styles.card}>
      <button
        type="button"
        className={`${styles.media} ${wide ? styles.wide : ''}`}
        onClick={(e) => onOpen(e.currentTarget)}
        aria-label={`Ver ${work.title} en grande`}
        aria-haspopup="dialog"
      >
        <WorkImage
          image={cover}
          className={styles.image}
          sizes={wide ? '(min-width: 900px) 66vw, 100vw' : '(min-width: 900px) 33vw, (min-width: 360px) 50vw, 100vw'}
        />
        <span className={styles.overlay} aria-hidden="true">
          <span className={styles.view}>
            <Maximize2 size={16} strokeWidth={1.75} />
            Ver pieza
          </span>
        </span>
        {photoCount > 1 && (
          <span className={styles.badge}>
            <Images size={13} strokeWidth={2} aria-hidden />
            {photoCount}
            <span className="visually-hidden"> fotografías</span>
          </span>
        )}
      </button>

      <div className={styles.caption}>
        <p className={styles.category}>{categoryLabel(work.categories[0])}</p>
        <h3 className={styles.title}>{work.title}</h3>
        {work.summary && <p className={styles.summary}>{work.summary}</p>}
      </div>
    </article>
  )
}
