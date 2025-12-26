import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Async thunk pour charger les factures depuis le JSON
export const fetchFactures = createAsyncThunk(
  'factures/fetchFactures',
  async () => {
    const response = await fetch('/data/factures.json')
    const data = await response.json()
    return data
  }
)

const facturesSlice = createSlice({
  name: 'factures',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    addFacture: (state, action) => {
      const newFacture = {
        id: Math.max(...state.items.map(f => f.id), 0) + 1,
        ...action.payload,
      }
      state.items.push(newFacture)
    },
    updateFacture: (state, action) => {
      const index = state.items.findIndex(f => f.id === action.payload.id)
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload }
      }
    },
    deleteFacture: (state, action) => {
      state.items = state.items.filter(f => f.id !== action.payload)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFactures.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchFactures.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchFactures.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
  },
})

export const { addFacture, updateFacture, deleteFacture } = facturesSlice.actions
export default facturesSlice.reducer

