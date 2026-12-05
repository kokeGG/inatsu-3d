/** Flor de cerezo en SVG (5 pétalos con la muesca característica). */
const PETAL = 'M0 -6 C -15 -16 -17 -36 -7 -46 L 0 -39 L 7 -46 C 17 -36 15 -16 0 -6 Z'

export function SakuraBlossom({ size = 24, color = 'currentColor', center = 'var(--c-cherry)', className, style }) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      width={size}
      height={size}
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <g fill={color}>
        {[0, 72, 144, 216, 288].map((r) => (
          <path key={r} d={PETAL} transform={`rotate(${r})`} />
        ))}
      </g>
      <circle r="6" fill={center} />
    </svg>
  )
}

/** Pétalo suelto (útil como detalle decorativo). */
export function SakuraPetal({ size = 14, color = 'currentColor', className, style }) {
  return (
    <svg viewBox="-20 -48 40 44" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path d={PETAL} fill={color} />
    </svg>
  )
}
