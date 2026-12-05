import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { navLinks, socialLinks } from '../../config/site'
import { brand } from '../../data/imageHelpers'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrollLock } from '../../hooks/useScrollLock'
import { SocialIcon } from '../ui/SocialIcon'
import { EASE } from '../ui/Reveal'
import styles from './Navbar.module.css'

const sectionIds = navLinks.map((l) => l.id)
const menuLinks = navLinks.filter((l) => l.id !== 'contacto')

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  useScrollLock(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 900px)')
    const onMq = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`${styles.header} ${scrolled || open ? styles.scrolled : ''}`}>
      <nav className={`container ${styles.nav}`} aria-label="Principal">
        <a href="#inicio" className={styles.brand} onClick={close} aria-label="INATSU — ir al inicio">
          <img src={brand.markSmall} alt="" width="40" height="37" className={styles.mark} />
          <img src={brand.wordmark} alt="INATSU" width="104" height="16" className={styles.wordmark} />
        </a>

        <ul className={styles.links}>
          {menuLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`${styles.link} ${active === link.id ? styles.active : ''}`}
                aria-current={active === link.id ? 'true' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contacto" className={styles.cta}>
          Contacto
          <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
        </a>

        <button
          type="button"
          className={`${styles.burger} ${open ? styles.burgerOpen : ''}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className={styles.sheet}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <ul className={styles.sheetLinks}>
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.4, ease: EASE }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={close}
                    className={`${styles.sheetLink} ${active === link.id ? styles.sheetActive : ''}`}
                  >
                    <span className={styles.sheetIndex}>0{i + 1}</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className={styles.sheetFooter}>
              {socialLinks.map((c) => (
                <a key={c.id} href={c.href} target="_blank" rel="noopener noreferrer" className={styles.sheetSocial}>
                  <SocialIcon name={c.icon} size={20} />
                  {c.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
