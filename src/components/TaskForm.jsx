import { useDispatch, useSelector } from 'react-redux'
import { addTask, selectMembers } from '../redux/slices/membersSlice'
import { useState } from 'react'
import {toast} from 'react-toastify'

export default function TaskForm() {
  const dispatch = useDispatch()
  const members = useSelector(selectMembers)
  const [memberId, setMemberId] = useState('')
  const [title, setTitle] = useState('')
  const [dueDate, setDueDate] = useState('')

  const submit = (e) => {
    e.preventDefault()
    toast.success('Task assigned successfully!')
    if (!memberId || !title || !dueDate) return
    dispatch(addTask({ memberId, title, dueDate }))
    setTitle('')
    setDueDate('')
  }

  return (
    <form
      onSubmit={submit}
      className="bg-gradient-to-r from-violet-200 to-pink-200 dark:bg-gradient-to-r dark:from-slate-500 dark:to-slate-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 p-4 grid grid-cols-1 md:grid-cols-4 gap-3"
    >
      <select
        className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded bg-white dark:bg-gray-800"
        value={memberId}
        onChange={(e) => setMemberId(e.target.value)}
      >
        <option value="" required>Select Member</option>
        {members.map((m) => (
          <option key={m.id} value={m.id}>
            {m.name}
          </option>
        ))}
      </select>

      <input
        className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded bg-white dark:bg-gray-800"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="date"
        className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded bg-white dark:bg-gray-800"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        required
      />

      <button
        className="inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition"
        type="submit"
      >
        Assign Task
      </button>
    </form>
  )
}
