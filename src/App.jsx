import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { fetchClients } from './store/slices/clientsSlice'
import { fetchFactures } from './store/slices/facturesSlice'
import './App.css'
import LoadingAnimation from './components/LoadingAnimation'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Clients from './pages/Clients'
import Factures from './pages/Factures'
import FactureDetail from './pages/FactureDetail'

function App() {
  const dispatch = useDispatch()
  const [showAnimation, setShowAnimation] = useState(true)

  useEffect(() => {
    // Charger les données depuis Redux
    dispatch(fetchClients())
    dispatch(fetchFactures())
    
    // Hide animation after 2.5 seconds (matching CSS animation duration)
    const timer = setTimeout(() => {
      setShowAnimation(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [dispatch])

  return (
    <Router>
      <>
        {showAnimation && <LoadingAnimation />}
        <div className="app-container">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/factures" element={<Factures />} />
            <Route path="/factures/:id" element={<FactureDetail />} />
          </Routes>
        </div>
      </>
    </Router>
  )
}

export default App
