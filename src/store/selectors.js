// Sélecteurs pour les clients
export const selectAllClients = (state) => state.clients.items
export const selectClientsLoading = (state) => state.clients.loading
export const selectClientsError = (state) => state.clients.error
export const selectClientById = (state, clientId) =>
  state.clients.items.find((client) => client.id === clientId)

// Sélecteurs pour les factures
export const selectAllFactures = (state) => state.factures.items
export const selectFacturesLoading = (state) => state.factures.loading
export const selectFacturesError = (state) => state.factures.error
export const selectFactureById = (state, factureId) =>
  state.factures.items.find((facture) => facture.id === factureId)
export const selectFacturesByClientId = (state, clientId) =>
  state.factures.items.filter((facture) => facture.id_client === clientId)

