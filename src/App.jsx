import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import ClienteDetallePage from './pages/ClienteDetallePage.jsx'

// Envuelve cada vista con la animación de entrada (opacity + translateY)
// y lleva el scroll al inicio cada vez que cambia la ruta.
function PageTransition({ children }) {
  const location = useLocation()

  useEffect(() => {
    // Si la navegación incluye un hash (ej. /#clientes), dejamos que la
    // sección destino haga su propio scroll suave en lugar de saltar al inicio.
    if (location.hash) return
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname, location.hash])

  return (
    <div key={location.pathname} className="view-transition">
      {children}
    </div>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />
        <Route
          path="/cliente/:id"
          element={
            <PageTransition>
              <ClienteDetallePage />
            </PageTransition>
          }
        />
      </Routes>
    </>
  )
}
