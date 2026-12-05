/**
 * Categorías de la galería.
 *
 * - `id`: identificador interno (se usa en `works.js` dentro de `categories`).
 * - `label`: texto que se muestra en los filtros y en las tarjetas.
 *
 * Para agregar una categoría nueva, añade un objeto aquí y úsala en tus trabajos.
 * El filtro "Todas" se agrega automáticamente.
 */
export const categories = [
  { id: 'figuras', label: 'Figuras' },
  { id: 'decoracion', label: 'Decoración' },
  { id: 'personalizados', label: 'Personalizados' },
  { id: 'accesorios', label: 'Accesorios' },
  { id: 'otros', label: 'Otros' },
]

export const ALL_CATEGORY = { id: 'todas', label: 'Todas' }

export const categoryLabel = (id) => categories.find((c) => c.id === id)?.label ?? id
