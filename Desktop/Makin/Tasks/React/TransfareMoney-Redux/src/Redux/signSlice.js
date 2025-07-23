
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: [],
}

export const signSlice = createSlice({
  name: 'sign',
  initialState,
  reducers: {
    sendData: (state, action) => {
      state.data.push(action.payload)
    },
    addNewData: (state, action) => {
      state.data.push(action.payload);
    },
  },
})

export const { sendData,addNewData } = signSlice.actions

