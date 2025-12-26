import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react'
import { deleteFacture, updateFacture } from '../store/slices/facturesSlice'
import './FactureDetail.css'

function FactureDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const factures = useSelector((state) => state.factures.items)
  const clients = useSelector((state) => state.clients.items)

  const facture = factures.find(f => f.id === parseInt(id))
  const client = facture ? clients.find(c => c.id === facture.id_client) : null

  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    date: facture?.date || '',
    prix: facture?.prix || 0,
    etat: facture?.etat || ''
  })

  if (!facture) {
    return (
      <div className="facture-detail-page">
        <div className="error-message">
          <h2>Facture non trouvée</h2>
          <button onClick={() => navigate('/factures')} className="btn-back">
            Retour aux factures
          </button>
        </div>
      </div>
    )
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

  const handleDelete = () => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer la facture #${facture.id}?`)) {
      dispatch(deleteFacture(facture.id))
      navigate('/factures')
    }
  }

  const handleEdit = () => {
    setIsEditing(true)
  }

  const handleSave = () => {
    dispatch(updateFacture({
      id: facture.id,
      ...editForm
    }))
    setIsEditing(false)
    alert('Facture mise à jour avec succès!')
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditForm({
      date: facture.date,
      prix: facture.prix,
      etat: facture.etat
    })
  }

  return (
    <div className="facture-detail-page">
      <button onClick={() => navigate('/factures')} className="btn-back">
        ← Retour aux factures
      </button>

      <div className="detail-container">
        <div className="detail-header">
          <h1>Facture #{facture.id}</h1>
          <span 
            className="detail-etat" 
            style={{ backgroundColor: getEtatColor(facture.etat) }}
          >
            {facture.etat}
          </span>
        </div>

        <div className="detail-content">
          <div className="detail-section">
            <h3>Informations Générales</h3>
            <div className="detail-item">
              <span className="detail-label">ID Facture:</span>
              <span className="detail-value">{facture.id}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">ID Client:</span>
              <span className="detail-value">{facture.id_client}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Client:</span>
              <span className="detail-value">{client ? client.nom : 'Client inconnu'}</span>
            </div>
          </div>

          <div className="detail-section">
            <h3>Détails de la Facture</h3>
            {isEditing ? (
              <>
                <div className="detail-item">
                  <span className="detail-label">Date:</span>
                  <input
                    type="date"
                    value={editForm.date}
                    onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                    className="edit-input"
                  />
                </div>
                <div className="detail-item">
                  <span className="detail-label">Prix:</span>
                  <input
                    type="number"
                    step="0.01"
                    value={editForm.prix}
                    onChange={(e) => setEditForm({ ...editForm, prix: parseFloat(e.target.value) })}
                    className="edit-input"
                  />
                </div>
                <div className="detail-item">
                  <span className="detail-label">État:</span>
                  <select
                    value={editForm.etat}
                    onChange={(e) => setEditForm({ ...editForm, etat: e.target.value })}
                    className="edit-input"
                  >
                    <option value="payée">Payée</option>
                    <option value="en attente">En attente</option>
                    <option value="annulée">Annulée</option>
                  </select>
                </div>
              </>
            ) : (
              <>
                <div className="detail-item">
                  <span className="detail-label">Date:</span>
                  <span className="detail-value">{facture.date}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Prix:</span>
                  <span className="detail-value price">{facture.prix.toFixed(2)} €</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">État:</span>
                  <span 
                    className="detail-value etat-badge" 
                    style={{ backgroundColor: getEtatColor(facture.etat) }}
                  >
                    {facture.etat}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="detail-actions">
          {isEditing ? (
            <>
              <button onClick={handleSave} className="btn-save">
                Enregistrer
              </button>
              <button onClick={handleCancel} className="btn-cancel">
                Annuler
              </button>
            </>
          ) : (
            <>
              <button onClick={handleEdit} className="btn-edit">
                ✏️ Éditer
              </button>
              <button onClick={handleDelete} className="btn-delete">
                🗑️ Supprimer
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default FactureDetail

