import { configureStore } from '@reduxjs/toolkit'
import clientsReducer from './slices/clientsSlice'
import facturesReducer from './slices/facturesSlice'

export const store = configureStore({
  reducer: {
    clients: clientsReducer,
    factures: facturesReducer,
  },
})

export default store

