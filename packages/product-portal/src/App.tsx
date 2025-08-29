import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { TooltipProvider } from '@shared'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'

function App() {
  // Simple auth state for demo purposes
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('productPortalAuth') === 'true'
  })

  useEffect(() => {
    // Listen for auth changes from Login page
    const handleStorageChange = () => {
      setIsAuthenticated(localStorage.getItem('productPortalAuth') === 'true')
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  return (
    <TooltipProvider>
      <Router>
        <Routes>
          <Route 
            path="/login" 
            element={
              isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              isAuthenticated ? <Dashboard /> : <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/" 
            element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} 
          />
        </Routes>
      </Router>
    </TooltipProvider>
  )
}

export default App