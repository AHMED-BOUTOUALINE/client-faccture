import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Async thunk pour charger les clients depuis le JSON
export const fetchClients = createAsyncThunk(
  'clients/fetchClients',
  async () => {
    const response = await fetch('/data/clients.json')
    const data = await response.json()
    return data
  }
)

const clientsSlice = createSlice({
  name: 'clients',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    addClient: (state, action) => {
      const newClient = {
        id: Math.max(...state.items.map(c => c.id), 0) + 1,
        ...action.payload,
      }
      state.items.push(newClient)
    },
    updateClient: (state, action) => {
      const index = state.items.findIndex(c => c.id === action.payload.id)
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload }
      }
    },
    deleteClient: (state, action) => {
      state.items = state.items.filter(c => c.id !== action.payload)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClients.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchClients.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchClients.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
  },
})

export const { addClient, updateClient, deleteClient } = clientsSlice.actions
export default clientsSlice.reducer

