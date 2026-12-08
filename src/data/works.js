/**
 * Trabajos de impresión 3D que se muestran en la galería.
 *
 * ── Cómo agregar un trabajo ─────────────────────────────────────────────────
 * 1. Copia la fotografía a la carpeta `trabajos/` (en la raíz del proyecto).
 * 2. Ejecuta `npm run images` para generar las versiones optimizadas.
 * 3. Agrega un objeto a este arreglo usando el nombre EXACTO del archivo.
 *
 * Campos:
 * - id           Identificador único (sin espacios).
 * - title        Nombre de la pieza.
 * - categories   Uno o más ids de `categories.js`. El primero es el principal.
 * - summary      Frase corta para la tarjeta.
 * - description  Texto para la vista ampliada.
 * - images       Lista de fotos: { file, alt, focus? }.
 *                  · file  → nombre del archivo dentro de `trabajos/`.
 *                           Si el archivo no existe se muestra un placeholder
 *                           claramente marcado como "Fotografía próximamente".
 *                  · focus → (opcional) punto de enfoque del recorte en la
 *                           tarjeta, en formato CSS `object-position`, p. ej. '50% 30%'.
 * - layout       (opcional) 'wide' para tarjetas horizontales que ocupan dos columnas.
 * - details      (opcional) Lista corta de características.
 *
 * El orden del arreglo es el orden en que aparecen en la galería.
 */
export const works = [
  {
    id: 'pareja-padel',
    title: 'Pareja de pádel',
    categories: ['personalizados', 'figuras'],
    summary: 'Figuras personalizadas pintadas a mano.',
    description:
      'Una pareja convertida en figuras coleccionables, con sus raquetas, su ropa deportiva y cada detalle pintado a mano sobre una base compartida.',
    details: ['Diseño a partir de fotografías', 'Pintado a mano', 'Base incluida'],
    layout: 'wide',
    images: [
      {
        file: 'WhatsApp Image 2026-12-05 at 12.24.00 AM.jpeg',
        alt: 'Figuras impresas en 3D de un hombre y una mujer sosteniendo raquetas de pádel sobre una base gris',
      },
    ],
  },
  {
    id: 'auto-escala',
    title: 'Auto a escala',
    categories: ['otros'],
    summary: 'Modelo de sedán en acabado negro.',
    description:
      'Réplica de un sedán con rines detallados y acabado en negro. Una pieza ideal para quienes quieren llevar su auto favorito al escritorio.',
    images: [
      {
        file: 'WhatsApp Image 2026-12-05 at 12.24.01 AM-2.jpeg',
        alt: 'Modelo impreso en 3D de un sedán negro sostenido sobre una mano',
        focus: '50% 40%',
      },
    ],
  },
  {
    id: 'soporte-pulpo',
    title: 'Soporte pulpo',
    categories: ['accesorios', 'decoracion'],
    summary: 'Pieza funcional en dorado y negro.',
    description:
      'Soporte con forma de pulpo, impreso en filamento dorado satinado con base negra. Sus tentáculos combinan diseño escultórico y funcionalidad.',
    images: [
      {
        file: 'WhatsApp Image 2026-12-05 at 12.24.01 AM-3.jpeg',
        alt: 'Soporte impreso en 3D con tentáculos dorados y base negra',
        focus: '50% 62%',
      },
    ],
  },
  {
    id: 'squirtle',
    title: 'Squirtle',
    categories: ['accesorios', 'figuras'],
    summary: 'Una figura que también sostiene tu bebida.',
    description:
      'Squirtle azul con caparazón café que funciona como base para botellas. Una pieza divertida y útil para el escritorio.',
    images: [
      {
        file: 'WhatsApp Image 2026-12-05 at 12.24.01 AM-5.jpeg',
        alt: 'Figura de Squirtle azul con caparazón café impresa en 3D sobre fondo claro',
        focus: '50% 62%',
      },
      {
        file: 'WhatsApp Image 2026-12-05 at 12.24.01 AM-4.jpeg',
        alt: 'El mismo Squirtle impreso en 3D sosteniendo una botella sobre un escritorio',
        focus: '50% 60%',
      },
    ],
  },
  {
    id: 'organizador-corazon',
    title: 'Organizador corazón',
    categories: ['decoracion', 'accesorios'],
    summary: 'Organizador de brochas con llaveros a juego.',
    description:
      'Organizador en forma de corazón rojo con detalles en relieve, pensado para brochas de maquillaje o artículos de escritorio. Lo acompañan llaveros de personajes a juego.',
    images: [
      {
        file: 'WhatsApp Image 2026-12-05 at 12.24.01 AM-6.jpeg',
        alt: 'Organizador rojo en forma de corazón impreso en 3D con brochas de maquillaje',
      },
      {
        file: 'WhatsApp Image 2026-12-05 at 12.24.01 AM.jpeg',
        alt: 'Organizador de corazón con brochas y varios llaveros de personajes impresos en 3D',
      },
    ],
  },
  {
    id: 'cerdito-chef',
    title: 'Mascota cerdito chef',
    categories: ['personalizados', 'figuras'],
    summary: 'Figura de mascota para un negocio.',
    description:
      'Mascota de marca convertida en figura: un cerdito chef con gorro, utensilios y mandil con el nombre del negocio, pintado a mano con colores vivos.',
    details: ['Ideal para negocios y marcas', 'Pintado a mano'],
    images: [
      {
        file: 'WhatsApp Image 2026-12-05 at 12.24.02 AM-2.jpeg',
        alt: 'Figura impresa en 3D de un cerdito rosa vestido de chef con espátula y cuchara',
      },
    ],
  },
  {
    id: 'padre-e-hijo',
    title: 'Padre e hijo en dorado',
    categories: ['personalizados', 'figuras'],
    summary: 'Un recuerdo familiar en filamento dorado.',
    description:
      'Figura personalizada de un padre y su hijo, impresa en filamento dorado. El cabello rizado y los rasgos de cada uno se modelaron para hacerla única.',
    images: [
      {
        file: 'WhatsApp Image 2026-12-05 at 12.24.02 AM.jpeg',
        alt: 'Figura dorada impresa en 3D de un adulto y un niño de cabello rizado',
        focus: '50% 55%',
      },
    ],
  },
  {
    id: 'armas-he-man',
    title: 'Armas de He-Man',
    categories: ['personalizados'],
    summary: 'Hacha y espada pintadas con acabado metálico.',
    description:
      'Réplicas del hacha y la espada de He-Man, con textura de metal desgastado y detalles en dorado, turquesa y rojo pintados a mano.',
    details: ['Acabado metálico envejecido', 'Pintado a mano'],
    images: [
      {
        file: 'armas-he-man.png',
        alt: 'Hacha de doble filo y espada impresas en 3D con acabado plateado y detalles dorados, turquesa y rojos',
      },
    ],
  },
  {
    id: 'cortadores-galletas',
    title: 'Cortadores de galletas',
    categories: ['personalizados'],
    summary: 'Cortadores con sello de personajes a medida.',
    description:
      'Set de cortadores de galletas con sello en relieve de personajes infantiles. Marcan el contorno y los detalles del dibujo en la masa o el fondant.',
    details: ['Diseño a pedido', 'Cortador y sello en relieve'],
    images: [
      {
        file: 'cortadores-galletas.png',
        alt: 'Seis cortadores de galletas impresos en 3D en azul, café y negro con relieves de personajes infantiles',
      },
    ],
  },
  {
    id: 'estatua-griega',
    title: 'Estatua griega',
    categories: ['personalizados', 'figuras'],
    summary: 'Escultura clásica con acabado de mármol envejecido.',
    description:
      'Reproducción de una escultura griega clásica, con drapeado, serpiente y base rectangular. El acabado imita mármol blanco con pátina envejecida.',
    details: ['Acabado tipo mármol', 'Pátina envejecida'],
    images: [
      {
        file: 'estatua-griega.png',
        alt: 'Estatua griega impresa en 3D con acabado de mármol blanco envejecido sostenida sobre una mano',
        focus: '50% 45%',
      },
    ],
  },
]
