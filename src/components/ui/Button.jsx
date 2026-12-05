import styles from './Button.module.css'

/**
 * Botón / enlace con estilo de marca.
 * variant: 'primary' | 'secondary' | 'ghost' | 'sakura' | 'light'
 */
export function Button({ as, href, variant = 'primary', size = 'md', block = false, icon, className = '', children, ...rest }) {
  const Tag = as ?? (href ? 'a' : 'button')
  const cls = [styles.btn, styles[variant], styles[size], block && styles.block, className].filter(Boolean).join(' ')
  return (
    <Tag href={href} className={cls} {...rest}>
      <span>{children}</span>
      {icon && <span className={styles.icon}>{icon}</span>}
    </Tag>
  )
}
