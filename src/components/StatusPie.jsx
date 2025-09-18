import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const COLORS = ['#22c55e', '#eab308', '#3b82f6', '#9ca3af']

export default function StatusPie({ summary }) {
  const data = [
    { name: 'Working', value: summary.Working || 0 },
    { name: 'Break', value: summary.Break || 0 },
    { name: 'Meeting', value: summary.Meeting || 0 },
    { name: 'Offline', value: summary.Offline || 0 },
  ]

  return (
    <div className="bg-gradient-to-r from-violet-200 to-pink-200 dark:bg-gradient-to-r dark:from-slate-500 dark:to-slate-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 pb-8 pt-4 pl-4 h-72">
      <h3 className="font-semibold mb-3">Status Distribution</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={80}
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
