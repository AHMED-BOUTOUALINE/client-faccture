import { useSelector } from 'react-redux'
import './Clients.css'

function Clients() {
  const clients = useSelector((state) => state.clients.items)

  return (
    <div className="clients-page">
      <div className="page-header">
        <h1>Liste des Clients</h1>
        <p>{clients.length} client{clients.length > 1 ? 's' : ''} au total</p>
      </div>

      <div className="clients-grid">
        {clients.length > 0 ? (
          clients.map(client => (
            <div key={client.id} className="client-card">
              <div className="client-header">
                <span className="client-id">#{client.id}</span>
              </div>
              <div className="client-info">
                <div className="client-field">
                  <span className="field-label">Nom:</span>
                  <span className="field-value">{client.nom}</span>
                </div>
                <div className="client-field">
                  <span className="field-label">Ville:</span>
                  <span className="field-value">{client.ville}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <p>Aucun client trouvé</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Clients

