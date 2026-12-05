import { Reveal } from './Reveal'
import styles from './SectionHeading.module.css'

/** Encabezado de sección: etiqueta + palabra japonesa + título + texto. */
export function SectionHeading({ eyebrow, jp, title, children, align = 'left', id, tone = 'dark' }) {
  return (
    <Reveal className={`${styles.heading} ${styles[align]} ${styles[tone]}`}>
      {eyebrow && (
        <p className={styles.eyebrow}>
          <span className={styles.line} aria-hidden="true" />
          {eyebrow}
          {jp && (
            <span className={styles.jp} lang="ja" aria-hidden="true">
              {jp}
            </span>
          )}
        </p>
      )}
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {children && <p className={styles.text}>{children}</p>}
    </Reveal>
  )
}
