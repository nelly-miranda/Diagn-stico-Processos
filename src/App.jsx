import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { isAdmin } from './lib/supabase'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import NovoDiagnostico from './pages/NovoDiagnostico'
import DiagnosticoForm from './pages/DiagnosticoForm'
import Resultado from './pages/Resultado'
import Admin from './pages/Admin'

function PrivateRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="flex items-center justify-center h-screen text-gray-400">Carregando...</div>
  return user ? children : <Navigate to="/login" replace />
}

function AdminRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="flex items-center justify-center h-screen text-gray-400">Carregando...</div>
  if (!user) return <Navigate to="/login" replace />
  if (!isAdmin(user.email)) return <Navigate to="/dashboard" replace />
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/diagnostico/novo" element={<PrivateRoute><NovoDiagnostico /></PrivateRoute>} />
          <Route path="/diagnostico/:id" element={<PrivateRoute><DiagnosticoForm /></PrivateRoute>} />
          <Route path="/diagnostico/:id/resultado" element={<PrivateRoute><Resultado /></PrivateRoute>} />
          <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
