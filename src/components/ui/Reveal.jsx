import { motion } from 'framer-motion'

export const EASE = [0.22, 1, 0.36, 1]

/** Aparición suave al entrar en pantalla. */
export function Reveal({ as = 'div', delay = 0, y = 24, amount = 0.2, children, ...rest }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Component>
  )
}
