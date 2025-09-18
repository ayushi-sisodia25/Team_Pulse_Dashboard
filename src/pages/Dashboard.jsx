// dashboard.jsx

import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import Header from '../components/Header'
import MemberCard from '../components/MemberCard'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import StatusSelector from '../components/StatusSelector'
import StatusPie from '../components/StatusPie'
import { fetchMembers, selectFilteredSortedMembers, selectMembers, selectMembersSummary, setFilterStatus, toggleSortByActiveTasks } from '../redux/slices/membersSlice'

export default function Dashboard() {
  const dispatch = useDispatch()
  const role = useSelector((s) => s.role.currentRole)
  const members = useSelector(selectMembers)
  const filteredSorted = useSelector(selectFilteredSortedMembers)
  const summary = useSelector(selectMembersSummary)
  const loading = useSelector((s) => s.members.loading)
  const error = useSelector((s) => s.members.error)
  const currentUserId = useSelector((s) => s.role.currentUserId)
  const currentUser = members.find((m) => m.id === currentUserId) || null

  useEffect(() => {
    if (members.length === 0) dispatch(fetchMembers())
  }, [dispatch, members.length])

  return (
    <div className="min-h-screen text-gray-900 bg-gradient-to-r from-neutral-300 to-stone-400 dark:text-gray-100 dark:bg-gradient-to-r dark:from-slate-900 dark:to-slate-700 ">
      <Header />
      <main>
        {role === 'member' && !currentUser && (
          <div className="max-w-6xl mx-auto p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 p-4 text-center">
              <p className="text-lg font-semibold">
                Choose a member from the members list present at the right top.
              </p>
              <br />
              <p className="text-lg font-semibold text-gray-500 text-center">OR</p>
              <br />
              <p className="text-sm font-semibold">
                If you are the SUPREME LEADER, please select yourself (Switch to lead).
              </p>
            </div>
          </div>
        )}
      </main>
      {role === 'lead' || currentUser ? (
        <main
          className="max-w-6xl mx-auto p-4 space-y-4"
        >
          {loading && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 p-4">
              Loading team...
            </div>
          )}
          {error && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 p-4 text-red-600">
              {error}
            </div>
          )}

          {/* Summary */}

          {role === 'lead' ? (
            <>
              <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.entries(summary).map(([k, v]) => (
                  <div
                    key={k}
                    className="bg-gradient-to-r from-violet-200 to-pink-200 dark:bg-gradient-to-r dark:from-slate-500 dark:to-slate-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 p-4"
                  >
                    <p className="text-sm text-gray-500 dark:text-gray-400">{k}</p>
                    <p className="text-2xl font-semibold">{v}</p>
                  </div>
                ))}
              </section>

              <StatusPie summary={summary} />
              <TaskForm />

              {/* Filters */}
              <div className="bg-gradient-to-r from-violet-200 to-pink-200 dark:bg-gradient-to-r dark:from-slate-500 dark:to-slate-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 p-4 flex flex-wrap items-center gap-3">
                <span className="text-sm">Filters:</span>
                <select
                  className="px-3 py-2 border rounded bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                  onChange={(e) => dispatch(setFilterStatus(e.target.value))}
                >
                  {['All', 'Working', 'Break', 'Meeting', 'Offline'].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button
                  className="inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition"
                  onClick={() => dispatch(toggleSortByActiveTasks())}
                >
                  Sort by active tasks
                </button>
              </div>

              {/* Members list */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredSorted.map((m) => (
                  <MemberCard key={m.id} member={m} />
                ))}
              </div>
            </>
          ) : (
            <>
              <StatusSelector memberId={currentUser?.id} currentStatus={currentUser?.status} />
              <TaskList member={currentUser} />
            </>
          )}
        </main>
      ) : null}
    </div>
  )
}
