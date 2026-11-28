
import { Route, Routes } from 'react-router-dom'

import AuthPrompt from './components/AuthPrompt'
import Home from './pages/Home'
import Login from './pages/Login'
import Seats from './pages/Seats'
import Checkout from './pages/Checkout'
import MeusIngressos from './pages/MeusIngressos'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <>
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
      <AuthPrompt />
    </>
  )
}

export default App
