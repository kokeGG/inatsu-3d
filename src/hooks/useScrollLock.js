import { useEffect } from 'react'

let locks = 0

/** Bloquea el scroll del documento mientras `active` sea true (soporta varios usos a la vez). */
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return
    const html = document.documentElement
    if (locks === 0) {
      const scrollbar = window.innerWidth - html.clientWidth
      html.style.setProperty('--scrollbar-comp', `${scrollbar}px`)
      document.body.style.paddingRight = scrollbar ? `${scrollbar}px` : ''
      html.classList.add('is-locked')
    }
    locks += 1
    return () => {
      locks -= 1
      if (locks === 0) {
        html.classList.remove('is-locked')
        document.body.style.paddingRight = ''
        html.style.removeProperty('--scrollbar-comp')
      }
    }
  }, [active])
}
