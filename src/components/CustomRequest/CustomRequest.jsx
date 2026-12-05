import { ArrowRight } from 'lucide-react'
import { whatsapp, whatsappLink } from '../../config/site'
import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'
import { SakuraBlossom } from '../ui/SakuraBlossom'
import { SocialIcon } from '../ui/SocialIcon'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './CustomRequest.module.css'

const steps = [
  { title: 'Cuéntanos tu idea', text: 'Envíanos fotos, referencias o un boceto de lo que imaginas.' },
  { title: 'Lo revisamos contigo', text: 'Te orientamos sobre tamaño, colores y acabados.' },
  { title: 'Le damos forma', text: 'Imprimimos y terminamos tu pieza con cuidado.' },
]

export function CustomRequest({ onShowCustom }) {
  return (
    <section id="personalizados" className="section" aria-labelledby="personalizados-title">
      <div className="container">
        <Reveal className={styles.panel} y={32}>
          <SakuraBlossom size={360} color="rgba(255,255,255,0.035)" center="rgba(255,255,255,0.05)" className={styles.bigFlower} />

          <div className={styles.copy}>
            <SectionHeading eyebrow="Personalizados" jp="特注" title="¿Tienes una idea en mente?" id="personalizados-title" tone="light">
              En INATSU podemos ayudarte a convertirla en realidad.
            </SectionHeading>

            <div className={styles.actions}>
              <Button
                href={whatsappLink(whatsapp.customMessage)}
                target="_blank"
                rel="noopener noreferrer"
                variant="sakura"
                size="lg"
                icon={<SocialIcon name="whatsapp" size={18} />}
              >
                Cotizar mi proyecto
              </Button>
              <Button href="#trabajos" variant="light" size="lg" onClick={onShowCustom} icon={<ArrowRight />}>
                Ver personalizados
              </Button>
            </div>
          </div>

          <ol className={styles.steps}>
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} className={styles.step} delay={0.15 + i * 0.1}>
                <span className={styles.stepNum}>0{i + 1}</span>
                <div>
                  <h3 className={styles.stepTitle}>{s.title}</h3>
                  <p className={styles.stepText}>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
