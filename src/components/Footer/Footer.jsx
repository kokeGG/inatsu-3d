import { ArrowUp } from 'lucide-react'
import { navLinks, socialLinks, services, whatsappNumbers, whatsappLink, whatsapp, site } from '../../config/site'
import { brand } from '../../data/imageHelpers'
import { SocialIcon } from '../ui/SocialIcon'
import { SakuraBlossom } from '../ui/SakuraBlossom'
import styles from './Footer.module.css'

/** Rama de cerezo — detalle decorativo del footer. */
function SakuraBranch() {
  return (
    <svg className={styles.branch} viewBox="0 0 600 60" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <path
        d="M0 46 C 120 44, 190 30, 300 32 S 480 22, 600 14"
        fill="none"
        stroke="var(--c-ink)"
        strokeOpacity="0.18"
        strokeWidth="1.2"
      />
      <path d="M210 32 C 225 22, 236 18, 252 16" fill="none" stroke="var(--c-ink)" strokeOpacity="0.18" strokeWidth="1" />
      <path d="M400 26 C 410 36, 418 40, 434 44" fill="none" stroke="var(--c-ink)" strokeOpacity="0.18" strokeWidth="1" />
      <g>
        <SakuraBlossomAt x={252} y={16} s={20} />
        <SakuraBlossomAt x={300} y={32} s={14} light />
        <SakuraBlossomAt x={434} y={44} s={17} />
        <SakuraBlossomAt x={520} y={18} s={11} light />
      </g>
    </svg>
  )
}

const PETAL = 'M0 -6 C -15 -16 -17 -36 -7 -46 L 0 -39 L 7 -46 C 17 -36 15 -16 0 -6 Z'
function SakuraBlossomAt({ x, y, s, light }) {
  const k = s / 100
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {[0, 72, 144, 216, 288].map((r) => (
        <path key={r} d={PETAL} transform={`rotate(${r})`} fill={light ? 'var(--c-sakura-200)' : 'var(--c-sakura-300)'} />
      ))}
      <circle r="7" fill="var(--c-cherry)" />
    </g>
  )
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className="container">
        <SakuraBranch />

        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <a href="#inicio" className={styles.logo} aria-label="INATSU — volver al inicio">
              <img src={brand.full} alt="INATSU" width="900" height="796" loading="lazy" />
            </a>
            <p className={styles.tagline}>{site.tagline}</p>
          </div>

          <nav className={styles.col} aria-label="Pie de página">
            <p className={styles.colTitle}>Navegación</p>
            <ul>
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className={styles.link}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <p className={styles.colTitle}>Trabajamos</p>
            <ul className={styles.services}>
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <p className={styles.colTitle}>Contacto</p>
            <ul>
              {whatsappNumbers.map((w) => (
                <li key={w.number}>
                  <a
                    href={whatsappLink(whatsapp.defaultMessage, w.number)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                    aria-label={`WhatsApp ${w.display}`}
                  >
                    <SocialIcon name="whatsapp" size={16} />
                    {w.display}
                  </a>
                </li>
              ))}
            </ul>
            <ul className={styles.socials}>
              {socialLinks
                .filter((c) => c.icon !== 'whatsapp')
                .map((c) => (
                  <li key={c.id}>
                    <a
                      href={c.href}
                      target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      className={styles.social}
                      aria-label={c.label}
                    >
                      <SocialIcon name={c.icon} size={20} />
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {site.name}. Todos los derechos reservados.
          </p>
          <p className={styles.made}>
            <SakuraBlossom size={14} color="var(--c-sakura-300)" />
            Impresiones 3D
          </p>
          <a href="#inicio" className={styles.top}>
            Volver arriba <ArrowUp size={14} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}
