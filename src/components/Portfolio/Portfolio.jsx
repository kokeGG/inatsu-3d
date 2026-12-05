import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { works } from '../../data/works'
import { categories, ALL_CATEGORY } from '../../data/categories'
import { SectionHeading } from '../ui/SectionHeading'
import { SakuraBlossom } from '../ui/SakuraBlossom'
import { EASE } from '../ui/Reveal'
import { ProductCard } from '../ProductCard/ProductCard'
import { ProductModal } from '../ProductModal/ProductModal'
import styles from './Portfolio.module.css'

const filters = [ALL_CATEGORY, ...categories]

export function Portfolio({ filter, onFilterChange }) {
  const [openIndex, setOpenIndex] = useState(null)
  const triggerRef = useRef(null)

  const visible = useMemo(
    () => (filter === ALL_CATEGORY.id ? works : works.filter((w) => w.categories.includes(filter))),
    [filter],
  )

  const counts = useMemo(() => {
    const map = { [ALL_CATEGORY.id]: works.length }
    categories.forEach((c) => (map[c.id] = works.filter((w) => w.categories.includes(c.id)).length))
    return map
  }, [])

  const openWork = (index, el) => {
    triggerRef.current = el
    setOpenIndex(index)
  }

  const closeWork = () => {
    setOpenIndex(null)
    // devuelve el foco a la tarjeta que abrió el modal
    requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }))
  }

  return (
    <section id="trabajos" className="section" aria-labelledby="trabajos-title">
      <div className="container">
        <div className={styles.header}>
          <SectionHeading eyebrow="Nuestros trabajos" jp="作品" title="Piezas que nacen de una idea" id="trabajos-title">
            Cada impresión es diseñada, impresa y terminada con cuidado. Explora algunas de las piezas que hemos creado.
          </SectionHeading>
        </div>

        <LayoutGroup id="filters">
          <div className={styles.filtersWrap}>
            <div className={styles.filters} role="toolbar" aria-label="Filtrar trabajos por categoría">
              {filters.map((cat) => {
                const isActive = filter === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`${styles.filter} ${isActive ? styles.filterActive : ''}`}
                    aria-pressed={isActive}
                    onClick={(e) => {
                      onFilterChange(cat.id)
                      e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="filter-pill"
                        className={styles.filterBg}
                        transition={{ type: 'spring', stiffness: 420, damping: 38 }}
                      />
                    )}
                    <span className={styles.filterLabel}>{cat.label}</span>
                    <span className={styles.filterCount}>{counts[cat.id]}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </LayoutGroup>

        <p className="visually-hidden" aria-live="polite">
          {visible.length} {visible.length === 1 ? 'trabajo' : 'trabajos'} en esta categoría
        </p>

        <motion.ul layout className={styles.grid}>
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((work, i) => (
              <motion.li
                key={work.id}
                layout
                className={`${styles.item} ${work.layout === 'wide' ? styles.wide : ''}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <ProductCard work={work} index={i} wide={work.layout === 'wide'} onOpen={(el) => openWork(i, el)} />
              </motion.li>
            ))}

            <motion.li
              key="cta"
              layout
              className={`${styles.item} ${styles.ctaItem}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <a href="#personalizados" className={styles.cta}>
                <SakuraBlossom size={44} color="var(--c-sakura-200)" className={styles.ctaFlower} />
                <span className={styles.ctaKicker}>Tu pieza aquí</span>
                <span className={styles.ctaTitle}>¿Tienes una idea en mente?</span>
                <span className={styles.ctaLink}>
                  Cuéntanos <ArrowRight size={16} aria-hidden />
                </span>
              </a>
            </motion.li>
          </AnimatePresence>
        </motion.ul>

        {visible.length === 0 && (
          <p className={styles.empty}>Pronto agregaremos piezas en esta categoría.</p>
        )}
      </div>

      <ProductModal
        works={visible}
        index={openIndex}
        onClose={closeWork}
        onNavigate={(i) => setOpenIndex(i)}
      />
    </section>
  )
}
