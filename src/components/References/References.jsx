import { references } from '../../data/references'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './References.module.css'

/** Capturas de mensajes de clientes (con datos personales censurados). */
export function References() {
  if (!references.length) return null

  return (
    <section id="referencias" className="section" aria-labelledby="referencias-title">
      <div className="container">
        <SectionHeading eyebrow="Referencias" jp="評判" title="Lo que dicen nuestros clientes" id="referencias-title">
          Mensajes reales de quienes ya recibieron su pieza. Ocultamos nombres, teléfonos y fotos para cuidar su
          privacidad.
        </SectionHeading>

        <ul className={styles.list}>
          {references.map((r, i) => (
            <Reveal as="li" key={r.file} className={styles.item} delay={0.08 * i}>
              <figure className={styles.figure}>
                <a
                  href={r.largeSrc}
                  target="_blank"
                  rel="noopener"
                  className={styles.phone}
                  style={{ backgroundColor: r.color }}
                  aria-label={`Ver captura completa: ${r.caption}`}
                >
                  <img
                    src={r.src}
                    srcSet={r.srcSet}
                    sizes="(min-width: 1000px) 270px, (min-width: 640px) 40vw, 72vw"
                    width={r.width}
                    height={r.height}
                    alt={r.alt}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                  />
                </a>
                <figcaption className={styles.caption}>{r.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
