import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import './Home.css'

function Home() {
  const clients = useSelector((state) => state.clients.items)
  const factures = useSelector((state) => state.factures.items)

  const totalFactures = factures.length
  const facturesPayees = factures.filter(f => f.etat.toLowerCase() === 'payée').length
  const facturesEnAttente = factures.filter(f => f.etat.toLowerCase() === 'en attente').length
  const totalMontant = factures.reduce((sum, f) => sum + f.prix, 0)

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Tableau de Bord</h1>
        <p>Vue d'ensemble de votre gestion</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Clients</h3>
            <p className="stat-value">{clients.length}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Total Factures</h3>
            <p className="stat-value">{totalFactures}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Factures Payées</h3>
            <p className="stat-value">{facturesPayees}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>En Attente</h3>
            <p className="stat-value">{facturesEnAttente}</p>
          </div>
        </div>

        <div className="stat-card stat-card-large">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Montant Total</h3>
            <p className="stat-value">{totalMontant.toFixed(2)} €</p>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Actions Rapides</h2>
        <div className="actions-grid">
          <Link to="/clients" className="action-card">
            <span className="action-icon">👥</span>
            <h3>Voir les Clients</h3>
            <p>Consulter la liste des clients</p>
          </Link>
          <Link to="/factures" className="action-card">
            <span className="action-icon">📊</span>
            <h3>Voir les Factures</h3>
            <p>Consulter toutes les factures</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home

