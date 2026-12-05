import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import styles from './SakuraAnimation.module.css'

/**
 * Pétalos de sakura cayendo — capa ambiental.
 *
 * - Canvas fijo DETRÁS del contenido (z-index inferior) con pointer-events: none,
 *   así nunca cubre fotos, textos ni botones ni intercepta clics/toques.
 * - Cantidad de pétalos según el ancho de pantalla (menos en móviles).
 * - Cada pétalo tiene "profundidad": los cercanos son más grandes, rápidos
 *   y opacos; los lejanos, pequeños y tenues.
 * - El scroll mueve los pétalos con parallax (según su profundidad) y les
 *   da un ligero impulso, para dar sensación de dinamismo.
 * - Se pausa cuando la pestaña no está visible.
 * - Con prefers-reduced-motion se dibuja una sola composición estática.
 */

const COLORS = ['#f6cad6', '#f2a7bc', '#e86a80', '#f9dbe4', '#ee8fa6']
const SPRITE = 64 // tamaño base del sprite pre-renderizado

/** Pre-renderiza cada color en un canvas pequeño (dibujar imágenes es mucho más barato). */
function createSprites() {
  return COLORS.map((color) => {
    const c = document.createElement('canvas')
    c.width = SPRITE
    c.height = SPRITE
    const ctx = c.getContext('2d')
    ctx.translate(SPRITE / 2, SPRITE / 2)
    const h = SPRITE * 0.92
    const w = h * 0.62
    const grad = ctx.createLinearGradient(0, h / 2, 0, -h / 2)
    grad.addColorStop(0, color)
    grad.addColorStop(1, '#fff3f6')
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.moveTo(0, h / 2)
    ctx.bezierCurveTo(-w * 0.95, h * 0.12, -w * 0.78, -h * 0.46, -w * 0.2, -h / 2)
    ctx.lineTo(0, -h * 0.36) // muesca del pétalo
    ctx.lineTo(w * 0.2, -h / 2)
    ctx.bezierCurveTo(w * 0.78, -h * 0.46, w * 0.95, h * 0.12, 0, h / 2)
    ctx.closePath()
    ctx.fill()
    // vena central muy sutil
    ctx.strokeStyle = 'rgba(232, 70, 124, 0.18)'
    ctx.lineWidth = 1.2
    ctx.beginPath()
    ctx.moveTo(0, h * 0.42)
    ctx.quadraticCurveTo(-1, 0, 0, -h * 0.3)
    ctx.stroke()
    return c
  })
}

function petalCount(width) {
  if (width < 480) return 11
  if (width < 900) return 16
  if (width < 1440) return 24
  return 30
}

const rand = (min, max) => min + Math.random() * (max - min)

function createPetal(w, h, scatter) {
  const z = Math.random() ** 1.4 // más pétalos lejanos que cercanos
  const mobile = w < 640
  const size = (mobile ? 8 : 10) + z * (mobile ? 10 : 16)
  return {
    x: rand(-20, w + 20),
    y: scatter ? rand(-h * 0.1, h) : rand(-60, -20),
    z,
    size,
    vy: 14 + z * 34, // px/s
    vx: rand(-4, 10), // brisa suave hacia la derecha
    swayAmp: rand(10, 34) * (0.5 + z),
    swayFreq: rand(0.35, 0.8),
    phase: rand(0, Math.PI * 2),
    rot: rand(0, Math.PI * 2),
    rotSpeed: rand(-0.9, 0.9),
    flip: rand(0, Math.PI * 2),
    flipSpeed: rand(0.6, 1.8),
    alpha: 0.28 + z * 0.4,
    sprite: Math.floor(Math.random() * COLORS.length),
    gust: 0,
  }
}

export function SakuraAnimation() {
  const canvasRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d', { alpha: true })
    const sprites = createSprites()
    let width = 0
    let height = 0
    let dpr = 1
    let petals = []
    let raf = 0
    let last = performance.now()
    let lastScroll = window.scrollY
    let scrollImpulse = 0
    let time = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, width < 640 ? 1.5 : 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const target = petalCount(width)
      if (petals.length > target) petals.length = target
      while (petals.length < target) petals.push(createPetal(width, height, true))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (const p of petals) {
        const sway = Math.sin(time * p.swayFreq + p.phase) * p.swayAmp
        const flipScale = Math.cos(p.flip) // simula el giro 3D del pétalo
        ctx.globalAlpha = p.alpha * (0.6 + 0.4 * Math.abs(flipScale))
        ctx.setTransform(dpr, 0, 0, dpr, (p.x + sway) * dpr, p.y * dpr)
        ctx.rotate(p.rot)
        ctx.scale(Math.max(Math.abs(flipScale), 0.18), 1)
        const s = p.size
        ctx.drawImage(sprites[p.sprite], -s / 2, -s / 2, s, s)
      }
      ctx.globalAlpha = 1
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const step = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      time += dt

      // Parallax de scroll: los pétalos cercanos se desplazan más que los lejanos
      const sy = window.scrollY
      const delta = sy - lastScroll
      lastScroll = sy
      scrollImpulse = scrollImpulse * 0.92 + Math.max(-40, Math.min(40, delta)) * 0.08

      for (const p of petals) {
        p.y += p.vy * dt - delta * (0.12 + p.z * 0.38)
        p.x += (p.vx + scrollImpulse * 0.6 * (0.4 + p.z)) * dt
        p.rot += (p.rotSpeed + scrollImpulse * 0.01) * dt
        p.flip += p.flipSpeed * dt

        if (p.y > height + 40 || p.x > width + 60 || p.x < -60) {
          Object.assign(p, createPetal(width, height, false))
        } else if (p.y < -80) {
          // al subir rápido, reaparecen por abajo
          p.y = height + 30
          p.x = rand(-20, width + 20)
        }
      }
      draw()
      raf = requestAnimationFrame(step)
    }

    let resizeTimer = 0
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        resize()
        if (reduced) draw()
      }, 150)
    }

    const onVisibility = () => {
      if (reduced) return
      if (document.hidden) {
        cancelAnimationFrame(raf)
      } else {
        last = performance.now()
        lastScroll = window.scrollY
        raf = requestAnimationFrame(step)
      }
    }

    resize()
    if (reduced) {
      // composición estática, sin movimiento
      petals = petals.slice(0, Math.ceil(petals.length / 2))
      draw()
    } else {
      raf = requestAnimationFrame(step)
    }

    window.addEventListener('resize', onResize, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduced])

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
}
