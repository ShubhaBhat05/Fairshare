import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

const spendingData = [
  { month: 'Jan', amount: 3200 },
  { month: 'Feb', amount: 4500 },
  { month: 'Mar', amount: 2800 },
  { month: 'Apr', amount: 5100 },
  { month: 'May', amount: 3900 },
  { month: 'Jun', amount: 6200 },
  { month: 'Jul', amount: 4800 },
  { month: 'Aug', amount: 7200 },
  { month: 'Sep', amount: 5600 },
  { month: 'Oct', amount: 4300 },
  { month: 'Nov', amount: 6800 },
  { month: 'Dec', amount: 5200 },
]

function SpendingChart() {
  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-slate-900">
          Monthly Spending
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Your shared expenses throughout the year
        </p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={spendingData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              tickFormatter={(value) => `₹${value / 1000}k`}
            />

            <Tooltip
              formatter={(value) => [`₹${value}`, 'Spending']}
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              }}
            />

            <Bar
              dataKey="amount"
              fill="#6366f1"
              radius={[6, 6, 0, 0]}
              maxBarSize={42}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default SpendingChart