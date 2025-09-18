import { createAsyncThunk, createSlice, nanoid } from '@reduxjs/toolkit'
import { createSelector } from "reselect";
export const STATUSES = ['Working', 'Break', 'Meeting', 'Offline']

// Load initial team from Random User API
export const fetchMembers = createAsyncThunk('members/fetchMembers', async (count = 10) => {
  const res = await fetch(`https://randomuser.me/api/?results=${count}&nat=us`)
  const data = await res.json()
  return data.results.map((u) => ({
    id: u.login.uuid,
    name: `${u.name.first} ${u.name.last}`,
    avatar: u.picture.thumbnail,
    status: 'Offline',
    tasks: [],
  }))
})

const membersSlice = createSlice({
  name: 'members',
  initialState: {
    list: [],
    loading: false,
    error: null,
    filterStatus: 'All',
    sortByActiveTasks: false,
  },
  reducers: {
    setStatus: (state, action) => {
      const { memberId, status } = action.payload
      const member = state.list.find((m) => m.id === memberId)
      if (member) member.status = status
    },
    addTask: {
      reducer: (state, action) => {
        const { memberId, task } = action.payload
        const member = state.list.find((m) => m.id === memberId)
        if (member) member.tasks.push(task)
      },
      prepare: ({ memberId, title, dueDate }) => ({
        payload: {
          memberId,
          task: { id: nanoid(), title, dueDate, progress: 0, completed: false },
        },
      }),
    },
    updateTaskProgress: (state, action) => {
      const { memberId, taskId, delta } = action.payload
      const member = state.list.find((m) => m.id === memberId)
      if (!member) return
      const task = member.tasks.find((t) => t.id === taskId)
      if (!task) return
      task.progress = Math.max(0, Math.min(100, task.progress + delta))
      task.completed = task.progress === 100
    },
    setFilterStatus: (state, action) => {
      state.filterStatus = action.payload
    },
    toggleSortByActiveTasks: (state) => {
      state.sortByActiveTasks = !state.sortByActiveTasks
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMembers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchMembers.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload
      })
      .addCase(fetchMembers.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Failed to load members'
      })
  },
})

export const {
  setStatus,
  addTask,
  updateTaskProgress,
  setFilterStatus,
  toggleSortByActiveTasks,
} = membersSlice.actions

export default membersSlice.reducer

// Selectors
export const selectMembers = (state) => state.members.list;

export const selectMembersSummary = createSelector(
  [selectMembers],
  (members) => {
    const summary = { Working: 0, Break: 0, Meeting: 0, Offline: 0 };
    for (const m of members) summary[m.status]++;
    return summary;
  }
);
const selectFilterStatus = (state) => state.members.filterStatus;
const selectSortByActiveTasks = (state) => state.members.sortByActiveTasks;

export const selectFilteredSortedMembers = createSelector(
  [selectMembers, selectFilterStatus, selectSortByActiveTasks],
  (members, filterStatus, sortByActiveTasks) => {
    let result = [...members];

    // Apply filter
    if (filterStatus !== "All") {
      result = result.filter((m) => m.status === filterStatus);
    }

    // Apply sorting
    if (sortByActiveTasks) {
      result.sort((a, b) => {
        const aActive = a.tasks.filter((t) => !t.completed).length;
        const bActive = b.tasks.filter((t) => !t.completed).length;
        return bActive - aActive;
      });
    }

    return result;
  }
);