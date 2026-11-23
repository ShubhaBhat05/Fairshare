
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { Download, TrendingUp, Users, Wallet } from 'lucide-react'

const monthlyData = [
  { month: 'Jun', amount: 4200 },
  { month: 'Jul', amount: 5800 },
  { month: 'Aug', amount: 4900 },
  { month: 'Sep', amount: 7200 },
  { month: 'Oct', amount: 6100 },
  { month: 'Nov', amount: 8450 },
]

const categoryData = [
  { name: 'Food', value: 4200, color: '#6366f1' },
  { name: 'Travel', value: 2800, color: '#10b981' },
  { name: 'Shopping', value: 1800, color: '#f59e0b' },
  { name: 'Stay', value: 1200, color: '#ec4899' },
  { name: 'Others', value: 950, color: '#94a3b8' },
]

const groupData = [
  { name: 'Weekend Trip', amount: 8450, members: 5 },
  { name: 'Flat Expenses', amount: 12200, members: 4 },
  { name: 'College Friends', amount: 5680, members: 6 },
]

const formatCurrency = (amount: number) =>
  `₹${amount.toLocaleString('en-IN')}`

function Reports() {
  const totalSpending = categoryData.reduce(
    (total, item) => total + item.value,
    0,
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Reports & Analytics
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Understand your group spending and settlement patterns.
          </p>
        </div>

        <button
          onClick={() => alert('Report export will be connected later.')}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          <Download size={17} />
          Export Report
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total Group Spending</p>
            <div className="rounded-xl bg-indigo-50 p-2 text-indigo-600">
              <Wallet size={19} />
            </div>
          </div>
          <h3 className="mt-3 text-2xl font-bold text-slate-900">
            {formatCurrency(totalSpending)}
          </h3>
          <p className="mt-2 text-xs text-slate-500">
            Across all expense categories
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Active Groups</p>
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <Users size={19} />
            </div>
          </div>
          <h3 className="mt-3 text-2xl font-bold text-slate-900">3</h3>
          <p className="mt-2 text-xs text-slate-500">
            Groups with spending activity
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Monthly Trend</p>
            <div className="rounded-xl bg-amber-50 p-2 text-amber-600">
              <TrendingUp size={19} />
            </div>
          </div>
          <h3 className="mt-3 text-2xl font-bold text-slate-900">
            +38.5%
          </h3>
          <p className="mt-2 text-xs text-slate-500">
            Compared to the previous displayed month
          </p>
        </div>
      </div>

      {/* Monthly Chart */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="mb-6">
          <h3 className="font-semibold text-slate-900">
            Monthly Spending
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Spending trend over the last six months
          </p>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `₹${value / 1000}k`}
              />
              <Tooltip
                formatter={(value) => formatCurrency(Number(value))}
              />
              <Bar
                dataKey="amount"
                fill="#6366f1"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category + Groups */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Categories */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h3 className="font-semibold text-slate-900">
            Spending by Category
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Breakdown of recorded expenses
          </p>

          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={3}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => formatCurrency(Number(value))}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 space-y-3">
            {categoryData.map((category) => (
              <div
                key={category.name}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="text-sm text-slate-600">
                    {category.name}
                  </span>
                </div>
                <span className="text-sm font-medium text-slate-900">
                  {formatCurrency(category.value)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Group Spending */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h3 className="font-semibold text-slate-900">
            Group Spending
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Compare spending across groups
          </p>

          <div className="mt-6 space-y-6">
            {groupData.map((group) => {
              const percentage = Math.min(
                (group.amount / 12200) * 100,
                100,
              )

              return (
                <div key={group.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {group.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {group.members} members
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">
                      {formatCurrency(group.amount)}
                    </span>
                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-indigo-500 transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reports
