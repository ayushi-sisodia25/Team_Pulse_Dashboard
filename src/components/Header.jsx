import { useDispatch, useSelector } from 'react-redux'
import { switchRole, toggleDarkMode, setCurrentUserId } from '../redux/slices/roleSlice'
import { selectMembers } from '../redux/slices/membersSlice'
import { useEffect } from 'react'
import { Moon, Sun } from "lucide-react"

export default function Header() {
  const dispatch = useDispatch()
  const role = useSelector((s) => s.role.currentRole)
  const dark = useSelector((s) => s.role.darkMode)
  const members = useSelector(selectMembers)
  const currentUserId = useSelector((s) => s.role.currentUserId)

  useEffect(() => {
    document.querySelector('html').classList.remove('dark', 'light');
    document.querySelector('html').classList.add(dark ? 'dark' : 'light');
  }, [dark])

  return (
    <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
      {/* Left: Title */}
      <div className="flex items-center gap-3 border p-2 rounded bg-gradient-to-r from-[#ea580c] via-[#94541f] to-[#78350f]">
        <h1 className="text-xl font-semibold">Team Pulse Dashboard</h1>
      </div>

      {/* Center: Role label */}
      <div>
        <span className="text-sm md:text-base px-2 py-1 rounded font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200">
          {role === 'lead' ? 'Leader Mode' : 'Member Mode'}
        </span>
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-3">
        <select
          className="px-2 py-1 rounded bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-sm"
          value={currentUserId || ''}
          onChange={(e) => dispatch(setCurrentUserId(e.target.value || null))}
          hidden={role === 'lead'}
        >
          <option value="">Select User</option>
          {members.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>

        <button
          className="inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition"
          onClick={() => dispatch(switchRole(role === 'lead' ? 'member' : 'lead'))}
        >
          Switch to {role === 'lead' ? 'Member' : 'Lead'}
        </button>

        <button
          className="inline-flex items-center justify-center rounded-md p-2 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition"
          onClick={() => dispatch(toggleDarkMode())}
        >
          {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </header>
  )
}
