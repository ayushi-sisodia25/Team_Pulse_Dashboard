import { useDispatch } from 'react-redux'
import { updateTaskProgress } from '../redux/slices/membersSlice'

export default function TaskList({ member }) {
  const dispatch = useDispatch()

  if (!member)
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 p-4">
        Select a user to view tasks.
      </div>
    )

  return (
    <div className="bg-gradient-to-r from-violet-200 to-pink-200 dark:bg-gradient-to-r dark:from-slate-500 dark:to-slate-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 p-4">
      <h3 className="font-semibold mb-3">Your Tasks</h3>
      <div className="space-y-3">
        {member.tasks.length === 0 && (
          <p className="text-sm text-gray-500 dark:text-gray-400">No tasks yet.</p>
        )}

        {member.tasks.map((t) => (
          <div
            key={t.id}
            className="border border-gray-200 dark:border-gray-700 rounded p-3"
          >
            {/* Title + Status */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{t.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Due: {t.dueDate}
                </p>
              </div>
              <span
                className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                  t.completed
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200'
                }`}
              >
                {t.completed ? 'Completed' : 'In Progress'}
              </span>
            </div>

            {/* Progress bar + controls */}
            <div className="mt-2">
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-orange-600 h-2 rounded-full"
                  style={{ width: `${t.progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-sm">{t.progress}%</span>
                <div className="flex gap-2">
                  <button
                    className="inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition"
                    onClick={() =>
                      dispatch(
                        updateTaskProgress({
                          memberId: member.id,
                          taskId: t.id,
                          delta: -10,
                        })
                      )
                    }
                  >
                    -10%
                  </button>
                  <button
                    className="inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium bg-orange-600 text-white hover:bg-red-700 transition"
                    onClick={() =>
                      dispatch(
                        updateTaskProgress({
                          memberId: member.id,
                          taskId: t.id,
                          delta: 10,
                        })
                      )
                    }
                  >
                    +10%
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
