import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Check } from 'lucide-react'
import { categoryLabel } from '../../data/categories'
import { whatsappLink } from '../../config/site'
import { useScrollLock } from '../../hooks/useScrollLock'
import { WorkImage } from '../ui/WorkImage'
import { SocialIcon } from '../ui/SocialIcon'
import { Button } from '../ui/Button'
import { EASE } from '../ui/Reveal'
import styles from './ProductModal.module.css'

const SWIPE = 60

/**
 * Vista ampliada (lightbox) de un trabajo.
 * - Escritorio: foto a la izquierda, información a la derecha.
 * - Móvil: ocupa toda la pantalla; la foto arriba y el texto desplazable abajo.
 * - Teclado: Esc cierra, ← → cambian de pieza.
 * - Táctil: deslizar la foto cambia de foto (o de pieza si sólo hay una).
 */
export function ProductModal({ works, index, onClose, onNavigate }) {
  const open = index !== null && works[index] != null
  const work = open ? works[index] : null
  const [photo, setPhoto] = useState(0)
  const [direction, setDirection] = useState(0)
  const closeRef = useRef(null)
  const dialogRef = useRef(null)

  useScrollLock(open)

  // reinicia la foto activa al cambiar de pieza
  const [prevId, setPrevId] = useState(work?.id)
  if (work?.id !== prevId) {
    setPrevId(work?.id)
    setPhoto(0)
  }

  const go = (delta) => {
    if (!open || works.length < 2) return
    setDirection(delta)
    onNavigate((index + delta + works.length) % works.length)
  }

  const goPhoto = (delta) => {
    const total = work.images.length
    if (total < 2) return go(delta)
    setDirection(delta)
    setPhoto((p) => (p + delta + total) % total)
  }

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus({ preventScroll: true })
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab') trapFocus(e, dialogRef.current)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const content = (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className={styles.dialog}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <button ref={closeRef} type="button" className={styles.close} onClick={onClose} aria-label="Cerrar">
              <X size={22} strokeWidth={1.75} />
            </button>

            {/* ---------- Foto ---------- */}
            <div className={`${styles.stage} ${work.images.length > 1 ? styles.hasThumbs : ''}`}>
              <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                <motion.div
                  key={`${work.id}-${photo}`}
                  className={styles.slide}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -40 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -SWIPE) goPhoto(1)
                    else if (info.offset.x > SWIPE) goPhoto(-1)
                  }}
                >
                  <WorkImage
                    image={work.images[photo]}
                    fit="contain"
                    eager
                    large
                    sizes="(min-width: 900px) 60vw, 100vw"
                    className={styles.photo}
                  />
                </motion.div>
              </AnimatePresence>

              {works.length > 1 && (
                <>
                  <button type="button" className={`${styles.arrow} ${styles.prev}`} onClick={() => go(-1)} aria-label="Pieza anterior">
                    <ChevronLeft size={22} strokeWidth={1.75} />
                  </button>
                  <button type="button" className={`${styles.arrow} ${styles.next}`} onClick={() => go(1)} aria-label="Pieza siguiente">
                    <ChevronRight size={22} strokeWidth={1.75} />
                  </button>
                </>
              )}

              {work.images.length > 1 && (
                <div className={styles.thumbs} role="tablist" aria-label="Fotografías de la pieza">
                  {work.images.map((img, i) => (
                    <button
                      key={img.file}
                      type="button"
                      role="tab"
                      aria-selected={i === photo}
                      aria-label={`Fotografía ${i + 1} de ${work.images.length}`}
                      className={`${styles.thumb} ${i === photo ? styles.thumbActive : ''}`}
                      onClick={() => {
                        setDirection(i > photo ? 1 : -1)
                        setPhoto(i)
                      }}
                    >
                      <WorkImage image={img} sizes="64px" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ---------- Información ---------- */}
            <div className={styles.info}>
              <div className={styles.infoInner}>
                <p className={styles.meta}>
                  {work.categories.map(categoryLabel).join(' · ')}
                  <span className={styles.counter}>
                    {String(index + 1).padStart(2, '0')} / {String(works.length).padStart(2, '0')}
                  </span>
                </p>
                <h3 id="modal-title" className={styles.title}>
                  {work.title}
                </h3>
                <p className={styles.description}>{work.description}</p>

                {work.details?.length > 0 && (
                  <ul className={styles.details}>
                    {work.details.map((d) => (
                      <li key={d}>
                        <Check size={16} strokeWidth={2} aria-hidden />
                        {d}
                      </li>
                    ))}
                  </ul>
                )}

                <div className={styles.actions}>
                  <Button
                    href={whatsappLink(`¡Hola INATSU! Vi la pieza "${work.title}" en su página y me gustaría algo similar.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    block
                    icon={<SocialIcon name="whatsapp" size={18} />}
                  >
                    Quiero algo similar
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return createPortal(content, document.body)
}

function trapFocus(e, root) {
  if (!root) return
  const focusables = root.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
  if (!focusables.length) return
  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}
