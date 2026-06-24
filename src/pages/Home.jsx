import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Perfil from '../components/Perfil.jsx'
import Habilidades from '../components/Habilidades.jsx'
import Clientes from '../components/Clientes.jsx'
import Planificacion from '../components/Planificacion.jsx'
import Analisis from '../components/Analisis.jsx'
import Contacto from '../components/Contacto.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  const location = useLocation()

  // Si llegamos desde otra ruta con un hash (ej. /#clientes desde la
  // página de detalle), hacemos scroll suave hasta esa sección.
  useEffect(() => {
    if (!location.hash) return
    const el = document.querySelector(location.hash)
    if (el) {
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }
  }, [location.hash])

  return (
    <>
      <Hero />
      <Perfil />
      <Habilidades />
      <Clientes />
      <Planificacion />
      <Analisis />
      <Contacto />
      <Footer />
    </>
  )
}
