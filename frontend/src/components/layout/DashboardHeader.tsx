import { Plus, Search, Bell } from 'lucide-react'

type DashboardHeaderProps = {
  onAddExpense: () => void
}

function DashboardHeader({ onAddExpense }: DashboardHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-slate-500">Workspace / Overview</p>

        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Welcome back!
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Here's your group expense overview.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          aria-label="Search"
          className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600 transition hover:bg-slate-100"
        >
          <Search size={19} />
        </button>

        <button
          aria-label="Notifications"
          className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600 transition hover:bg-slate-100"
        >
          <Bell size={19} />
        </button>

        <button
          onClick={onAddExpense}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <Plus size={18} />
          <span>Add Expense</span>
        </button>
      </div>
    </div>
  )
}

export default DashboardHeader