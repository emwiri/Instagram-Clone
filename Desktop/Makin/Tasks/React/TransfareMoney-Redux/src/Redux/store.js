
import { configureStore } from '@reduxjs/toolkit'
import { signSlice } from './signSlice'


const store = configureStore({
  reducer: {
    sign:signSlice.reducer,
  },
})

export default store
