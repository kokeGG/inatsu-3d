/**
 * Configuración general del sitio: datos de contacto, redes sociales y navegación.
 * Cambia aquí cualquier enlace y se actualizará en toda la página.
 */

export const site = {
  name: 'INATSU',
  tagline: 'Ideas que toman forma.',
  description:
    'Diseñamos e imprimimos en 3D figuras, decoración y piezas personalizadas, cuidando cada detalle desde la idea hasta el acabado final.',
}

/** Lo que trabajamos (se muestra en Contacto y en el footer). */
export const services = [
  'Figuras y decoración',
  'Prototipos',
  'Piezas personalizadas',
  'Regalos',
  'Impresión bajo pedido',
]

/**
 * WhatsApp — números en formato internacional, sólo dígitos
 * (código de país + número). México: '52' + 10 dígitos.
 * El primero es el principal: se usa en los botones de "Cotizar".
 */
export const whatsappNumbers = [
  { number: '527444252504', display: '744 425 2504' },
  { number: '527441653195', display: '744 165 3195' },
  { number: '525641522153', display: '564 152 2153' },
]

export const whatsapp = {
  ...whatsappNumbers[0],
  defaultMessage: '¡Hola INATSU! Me gustaría pedir información sobre sus impresiones 3D.',
  customMessage: '¡Hola INATSU! Tengo una idea para una pieza personalizada y me gustaría cotizarla.',
}

export const whatsappLink = (message = whatsapp.defaultMessage, number = whatsapp.number) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`

/**
 * Canales de contacto. Se muestran en la sección Contacto y en el footer.
 * - `icon`: nombre del ícono (ver src/components/ui/SocialIcon.jsx).
 * - Para ocultar un canal, pon `enabled: false`.
 */
export const contactChannels = [
  ...whatsappNumbers.map((w, i) => ({
    id: `whatsapp-${i + 1}`,
    label: 'WhatsApp',
    icon: 'whatsapp',
    value: w.display,
    href: whatsappLink(whatsapp.defaultMessage, w.number),
    cta: 'Enviar mensaje',
    enabled: true,
  })),
  {
    id: 'instagram',
    label: 'Instagram',
    icon: 'instagram',
    value: '@inatsu.3d',
    href: 'https://www.instagram.com/inatsu.3d',
    cta: 'Ver perfil',
    enabled: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    icon: 'facebook',
    value: 'INATSU',
    href: 'https://www.facebook.com/share/1A5SpcWC55/',
    cta: 'Visitar página',
    enabled: true,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    icon: 'tiktok',
    value: '@tu.usuario',
    href: 'https://tiktok.com/', // REEMPLAZAR
    cta: 'Ver videos',
    enabled: false,
  },
  {
    id: 'email',
    label: 'Correo',
    icon: 'email',
    value: 'hola@tudominio.com', // REEMPLAZAR
    href: 'mailto:hola@tudominio.com', // REEMPLAZAR
    cta: 'Escribir correo',
    enabled: false,
  },
]

export const activeChannels = contactChannels.filter((c) => c.enabled)

/** Un ícono por red (para footer y menú móvil): evita repetir WhatsApp tres veces. */
export const socialLinks = activeChannels.filter(
  (c, i, all) => all.findIndex((o) => o.icon === c.icon) === i,
)

/** Secciones de la navegación (el `id` debe coincidir con el de la sección). */
export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'trabajos', label: 'Nuestros trabajos' },
  { id: 'referencias', label: 'Referencias' },
  { id: 'nosotros', label: 'Sobre nosotros' },
  { id: 'contacto', label: 'Contacto' },
]
