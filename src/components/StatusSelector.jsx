import { useDispatch } from 'react-redux'
import { setStatus, STATUSES } from '../redux/slices/membersSlice'

export default function StatusSelector({ memberId, currentStatus }) {
  const dispatch = useDispatch()

  return (
    <div className="bg-gradient-to-r from-violet-200 to-pink-200 dark:bg-gradient-to-r dark:from-slate-500 dark:to-slate-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 p-4">
      <h3 className="font-semibold mb-3">Update Your Status</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {STATUSES.map((s) => (
          <button
            key={s}
            className={`inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition ${
              currentStatus === s
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
            }`}
            onClick={() => dispatch(setStatus({ memberId, status: s }))}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
