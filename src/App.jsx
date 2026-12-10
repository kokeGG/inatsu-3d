import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ALL_CATEGORY } from './data/categories'
import { SakuraAnimation } from './components/SakuraAnimation/SakuraAnimation'
import { Navbar } from './components/Navbar/Navbar'
import { Hero, HeroBackdrop } from './components/Hero/Hero'
import { Portfolio } from './components/Portfolio/Portfolio'
import { References } from './components/References/References'
import { About } from './components/About/About'
import { CustomRequest } from './components/CustomRequest/CustomRequest'
import { Contact } from './components/Contact/Contact'
import { Footer } from './components/Footer/Footer'

/**
 * Capas visuales (de abajo hacia arriba):
 *   0 · Fondo del hero
 *   1 · Pétalos de sakura (pointer-events: none)
 *   2 · Contenido de la página
 *  50 · Navbar   ·  100 · Modal
 */
export default function App() {
  const [filter, setFilter] = useState(ALL_CATEGORY.id)

  // Si se abre la página con un ancla (#trabajos, #contacto…), ir a esa sección
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView(), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#trabajos" className="skip-link">
        Saltar a nuestros trabajos
      </a>
      <HeroBackdrop />
      <SakuraAnimation />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 2 }}>
        <Hero />
        <Portfolio filter={filter} onFilterChange={setFilter} />
        <References />
        <About />
        <CustomRequest onShowCustom={() => setFilter('personalizados')} />
        <Contact />
      </main>
      <div style={{ position: 'relative', zIndex: 2 }}>
        <Footer />
      </div>
    </MotionConfig>
  )
}
