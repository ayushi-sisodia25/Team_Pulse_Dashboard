import { configureStore } from '@reduxjs/toolkit'
import roleReducer from './slices/roleSlice'
import membersReducer from './slices/membersSlice'

const STORAGE_KEY = 'team-pulse-state'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return undefined
    return JSON.parse(raw)
  } catch {
    return undefined
  }
}

function saveState(state) {
  try {
    const toSave = {
      role: state.role,
      members: state.members,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
  } catch {}
}

export const store = configureStore({
  reducer: {
    role: roleReducer,
    members: membersReducer,
  },
  preloadedState: loadState(),
})

store.subscribe(() => saveState(store.getState()))

export default store
