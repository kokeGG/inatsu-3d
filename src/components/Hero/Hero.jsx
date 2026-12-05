import { motion } from 'framer-motion'
import { ArrowRight, ArrowDown } from 'lucide-react'
import { site } from '../../config/site'
import { brand } from '../../data/imageHelpers'
import { Button } from '../ui/Button'
import { EASE } from '../ui/Reveal'
import styles from './Hero.module.css'

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay },
})

/**
 * Fondo del hero. Se renderiza fuera del contenido (debajo de la capa de
 * pétalos) para que los pétalos se vean sobre el fondo pero detrás del texto.
 */
export function HeroBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.glowA} />
      <div className={styles.glowB} />
      <svg className={styles.waves} width="100%" height="100%">
        <defs>
          <pattern id="seigaiha" width="48" height="24" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="currentColor" strokeWidth="1">
              {[22, 16, 10].map((r) => (
                <g key={r}>
                  <circle cx="24" cy="24" r={r} />
                  <circle cx="0" cy="12" r={r} />
                  <circle cx="48" cy="12" r={r} />
                </g>
              ))}
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#seigaiha)" />
      </svg>
    </div>
  )
}

export function Hero() {
  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.1 }}
        >
          <div className={styles.disc} aria-hidden="true">
            <span className={styles.ring} />
          </div>
          <motion.img
            src={brand.mark}
            alt="Lobo de INATSU con ornamento de flores de cerezo"
            className={styles.logo}
            width="1000"
            height="933"
            fetchPriority="high"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 7, ease: 'easeInOut', repeat: Infinity }}
          />
          <p className={styles.vertical} lang="ja" aria-hidden="true">
            桜 ・ 立体造形
          </p>
        </motion.div>

        <div className={styles.copy}>
          <motion.p className={styles.eyebrow} {...fadeUp(0.25)}>
            Estudio de impresión 3D
          </motion.p>

          <motion.h1 id="hero-title" className={styles.title} {...fadeUp(0.35)}>
            <img src={brand.wordmark} alt="" width="900" height="138" className={styles.wordmark} />
            <span className="visually-hidden">{site.name}</span>
          </motion.h1>

          <motion.p className={styles.tagline} {...fadeUp(0.45)}>
            {site.tagline}
          </motion.p>

          <motion.p className={styles.description} {...fadeUp(0.55)}>
            {site.description}
          </motion.p>

          <motion.div className={styles.actions} {...fadeUp(0.65)}>
            <Button href="#trabajos" size="lg" icon={<ArrowRight />}>
              Explorar nuestros trabajos
            </Button>
            <Button href="#contacto" size="lg" variant="secondary">
              Contáctanos
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#trabajos"
        className={styles.scrollCue}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        aria-label="Ir a nuestros trabajos"
      >
        <span>Desliza</span>
        <ArrowDown size={16} strokeWidth={1.5} aria-hidden />
      </motion.a>
    </section>
  )
}
