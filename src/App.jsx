import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import AuthPrompt from './components/AuthPrompt'
import Footer from './components/Footer'
import Home from './pages/Home'
import Login from './pages/Login'
import Seats from './pages/Seats'
import Checkout from './pages/Checkout'
import MeusIngressos from './pages/MeusIngressos'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  const { pathname, hash } = useLocation()

  // Permite acessar a programação pelo rodapé, inclusive de outras páginas.
  useEffect(() => {
    if (pathname === '/' && hash === '#catalog-title') {
      document.getElementById('catalog-title')?.scrollIntoView({ block: 'start' })
    }
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/comprar/:movieId/:time"
            element={
              <ProtectedRoute>
                <Seats />
              </ProtectedRoute>
            }
          />

          <Route
            path="/checkout/:movieId/:time"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/meus-ingressos"
            element={
              <ProtectedRoute>
                <MeusIngressos />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
      <Footer />
      <AuthPrompt />
    </div>
  )
}

export default App
