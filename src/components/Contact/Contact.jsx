import { ArrowUpRight } from 'lucide-react'
import { activeChannels, services } from '../../config/site'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SocialIcon } from '../ui/SocialIcon'
import styles from './Contact.module.css'

export function Contact() {
  return (
    <section id="contacto" className="section" aria-labelledby="contacto-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <SectionHeading eyebrow="Contacto" jp="連絡" title="Hablemos de tu próxima pieza" id="contacto-title">
            Escríbenos para pedidos, cotizaciones o cualquier duda. Será un gusto ayudarte a darle forma a tu idea.
          </SectionHeading>

          <Reveal className={styles.services} delay={0.1}>
            <p className={styles.servicesTitle}>Trabajamos</p>
            <ul className={styles.serviceList}>
              {services.map((s) => (
                <li key={s} className={styles.service}>
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <ul className={styles.channels} data-count={activeChannels.length}>
          {activeChannels.map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 0.08}>
              <a
                href={c.href}
                target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className={`${styles.channel} ${i === 0 ? styles.featured : ''}`}
              >
                <span className={styles.icon}>
                  <SocialIcon name={c.icon} size={24} />
                </span>
                <span className={styles.text}>
                  <span className={styles.label}>{c.label}</span>
                  <span className={styles.value}>{c.value}</span>
                </span>
                <span className={styles.cta}>
                  <span className={styles.ctaText}>{c.cta}</span>
                  <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
