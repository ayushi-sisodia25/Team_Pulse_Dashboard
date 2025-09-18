import { STATUSES } from '../redux/slices/membersSlice'

const statusColor = {
  Working: 'bg-green-100 text-green-700',
  Break: 'bg-yellow-100 text-yellow-700',
  Meeting: 'bg-blue-100 text-blue-700',
  Offline:
    'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200',
}

export default function MemberCard({ member }) {
  const activeTasks = member.tasks.filter((t) => !t.completed).length

  return (
    <div className="bg-gradient-to-r from-violet-200 to-pink-200 dark:bg-gradient-to-r dark:from-slate-500 dark:to-slate-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 p-4 flex items-center gap-3">
      <img
        src={member.avatar}
        alt={member.name}
        className="w-10 h-10 rounded-full"
      />
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <p className="font-medium">{member.name}</p>
          <span
            className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${statusColor[member.status]}`}
          >
            {member.status}
          </span>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Active tasks: {activeTasks}
        </p>
      </div>
    </div>
  )
}
