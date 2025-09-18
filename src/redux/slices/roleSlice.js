import { createSlice } from '@reduxjs/toolkit'

const roleSlice = createSlice({
  name: 'role',
  initialState: {
    currentRole: 'member', // 'lead' | 'member'
    currentUserId: null,
    darkMode: false,
  },
  reducers: {
    switchRole: (state, action) => {
      state.currentRole = action.payload
    },
    setCurrentUserId: (state, action) => {
      state.currentUserId = action.payload
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode
    },
  },
})

export const { switchRole, setCurrentUserId, toggleDarkMode } = roleSlice.actions
export default roleSlice.reducer
