import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import './Factures.css'

function Factures() {
  const navigate = useNavigate()
  const factures = useSelector((state) => state.factures.items)
  const clients = useSelector((state) => state.clients.items)

  const getClientName = (clientId) => {
    const client = clients.find(c => c.id === clientId)
    return client ? client.nom : 'Client inconnu'
  }

  const getEtatColor = (etat) => {
    switch (etat.toLowerCase()) {
      case 'payée':
        return '#4caf50'
      case 'en attente':
        return '#ff9800'
      case 'annulée':
        return '#f44336'
      default:
        return '#888'
    }
  }

  const handleFactureClick = (factureId) => {
    navigate(`/factures/${factureId}`)
  }

  return (
    <div className="factures-page">
      <div className="page-header">
        <h1>Liste des Factures</h1>
        <p>{factures.length} facture{factures.length > 1 ? 's' : ''} au total</p>
      </div>

      <div className="factures-grid">
        {factures.length > 0 ? (
          factures.map(facture => (
            <div 
              key={facture.id} 
              className="facture-card"
              onClick={() => handleFactureClick(facture.id)}
            >
              <div className="facture-header">
                <span className="facture-id">Facture #{facture.id}</span>
                <span 
                  className="facture-etat" 
                  style={{ backgroundColor: getEtatColor(facture.etat) }}
                >
                  {facture.etat}
                </span>
              </div>
              <div className="facture-info">
                <div className="facture-field">
                  <span className="field-label">Client:</span>
                  <span className="field-value">{getClientName(facture.id_client)}</span>
                </div>
                <div className="facture-field">
                  <span className="field-label">Date:</span>
                  <span className="field-value">{facture.date}</span>
                </div>
                <div className="facture-field">
                  <span className="field-label">Prix:</span>
                  <span className="field-value price">{facture.prix.toFixed(2)} €</span>
                </div>
              </div>
              <div className="click-hint">Cliquez pour voir les détails</div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <p>Aucune facture trouvée</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Factures

