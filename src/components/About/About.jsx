import { works } from '../../data/works'
import { brand } from '../../data/imageHelpers'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SakuraBlossom } from '../ui/SakuraBlossom'
import { WorkImage } from '../ui/WorkImage'
import styles from './About.module.css'

/**
 * Fotos del collage: se toman de `works.js` por id.
 * Cambia estos ids para mostrar otras piezas.
 */
const COLLAGE = { main: 'cerdito-chef', secondary: 'padre-e-hijo' }

const pillars = [
  { n: '一', title: 'Diseño', text: 'Partimos de tu idea, una foto o un boceto y la modelamos pieza por pieza.' },
  { n: '二', title: 'Impresión', text: 'Damos forma a cada diseño capa por capa con impresión 3D.' },
  { n: '三', title: 'Acabado', text: 'Detalles, color y pintura a mano cuando la pieza lo pide.' },
]

const pick = (id) => works.find((w) => w.id === id)?.images[0]

export function About() {
  const main = pick(COLLAGE.main)
  const secondary = pick(COLLAGE.secondary)

  return (
    <section id="nosotros" className="section" aria-labelledby="nosotros-title">
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.collage} y={30}>
          {main && (
            <figure className={styles.main}>
              <WorkImage image={main} sizes="(min-width: 900px) 34vw, 70vw" />
            </figure>
          )}
          {secondary && (
            <figure className={styles.secondary}>
              <WorkImage image={secondary} sizes="(min-width: 900px) 18vw, 40vw" />
            </figure>
          )}
          <div className={styles.badge} aria-hidden="true">
            <img src={brand.markSmall} alt="" width="160" height="149" />
          </div>
          <SakuraBlossom size={56} color="var(--c-sakura-200)" className={styles.flower} />
        </Reveal>

        <div className={styles.copy}>
          <SectionHeading eyebrow="Sobre INATSU" jp="私たち" title="Un proyecto creativo que convierte ideas en objetos" id="nosotros-title">
            INATSU nace del gusto por crear. Unimos diseño, impresión 3D y detalle artesanal para que lo que imaginas
            pueda tenerse en las manos.
          </SectionHeading>

          <ol className={styles.pillars}>
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} className={styles.pillar} delay={0.1 + i * 0.1}>
                <span className={styles.num} lang="ja" aria-hidden="true">
                  {p.n}
                </span>
                <div>
                  <h3 className={styles.pillarTitle}>{p.title}</h3>
                  <p className={styles.pillarText}>{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
