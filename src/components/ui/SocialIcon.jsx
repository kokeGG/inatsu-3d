import { Mail, Globe } from 'lucide-react'

/**
 * Íconos de redes sociales (Lucide ya no incluye logotipos de marcas,
 * así que se dibujan aquí con trazos simples y coherentes con Lucide).
 */
const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const icons = {
  whatsapp: (p) => (
    <svg {...base} {...p}>
      <path d="M3.5 20.5 4.8 16.4A8.6 8.6 0 1 1 7.7 19.2Z" />
      <path d="M9 8.6c.2-.5.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.7l-.5.6c-.1.1-.2.3-.1.5.5 1 1.3 1.8 2.3 2.3.2.1.4 0 .5-.1l.6-.6c.2-.2.4-.2.7-.1l1.6.7c.3.1.4.3.4.6v.4c0 .4-.2.8-.6 1-.6.3-1.5.4-2.6 0-2-.7-3.7-2.4-4.5-4.4-.5-1.3-.5-2.4-.3-3Z" fill="currentColor" stroke="none" />
    </svg>
  ),
  instagram: (p) => (
    <svg {...base} {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
  facebook: (p) => (
    <svg {...base} {...p}>
      <path d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H9v3h2.5V21" />
    </svg>
  ),
  tiktok: (p) => (
    <svg {...base} {...p}>
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 3c.4 2.6 2.2 4.3 5 4.5" />
    </svg>
  ),
  email: (p) => <Mail {...p} strokeWidth={1.75} aria-hidden />,
  web: (p) => <Globe {...p} strokeWidth={1.75} aria-hidden />,
}

export function SocialIcon({ name, size = 22, ...rest }) {
  const Icon = icons[name] ?? icons.web
  return <Icon width={size} height={size} {...rest} />
}
