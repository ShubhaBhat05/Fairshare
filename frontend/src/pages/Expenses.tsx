
import { useState } from 'react'
import {
  Search,
  Receipt,
  ArrowUpRight,
  ArrowDownLeft,
  SlidersHorizontal,
  CalendarDays,
} from 'lucide-react'

type Expense = {
  id: number
  title: string
  group: string
  paidBy: string
  amount: number
  date: string
  category: string
  status: 'You paid' | 'You owe'
}

const expenses: Expense[] = [
  {
    id: 1,
    title: 'Dinner at Empire',
    group: 'Weekend Trip',
    paidBy: 'Student',
    amount: 1200,
    date: 'Nov 22, 2026',
    category: 'Food',
    status: 'You paid',
  },
  {
    id: 2,
    title: 'Cab to campus',
    group: 'College Friends',
    paidBy: 'Rahul',
    amount: 450,
    date: 'Nov 21, 2026',
    category: 'Transport',
    status: 'You owe',
  },
  {
    id: 3,
    title: 'Groceries',
    group: 'Flat Expenses',
    paidBy: 'Student',
    amount: 2100,
    date: 'Nov 21, 2026',
    category: 'Shopping',
    status: 'You paid',
  },
  {
    id: 4,
    title: 'Movie tickets',
    group: 'College Friends',
    paidBy: 'Ananya',
    amount: 800,
    date: 'Nov 20, 2026',
    category: 'Entertainment',
    status: 'You owe',
  },
  {
    id: 5,
    title: 'Hotel booking',
    group: 'Weekend Trip',
    paidBy: 'Karan',
    amount: 3500,
    date: 'Nov 19, 2026',
    category: 'Travel',
    status: 'You owe',
  },
  {
    id: 6,
    title: 'Electricity bill',
    group: 'Flat Expenses',
    paidBy: 'Student',
    amount: 1600,
    date: 'Nov 18, 2026',
    category: 'Bills',
    status: 'You paid',
  },
  {
    id: 7,
    title: 'Snacks',
    group: 'College Friends',
    paidBy: 'Meera',
    amount: 350,
    date: 'Nov 17, 2026',
    category: 'Food',
    status: 'You owe',
  },
  {
    id: 8,
    title: 'Train tickets',
    group: 'Weekend Trip',
    paidBy: 'Student',
    amount: 2400,
    date: 'Nov 16, 2026',
    category: 'Travel',
    status: 'You paid',
  },
]

function Expenses() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [groupFilter, setGroupFilter] = useState('All Groups')

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch =
      expense.title.toLowerCase().includes(search.toLowerCase()) ||
      expense.group.toLowerCase().includes(search.toLowerCase()) ||
      expense.paidBy.toLowerCase().includes(search.toLowerCase())

    const matchesStatus =
      filter === 'All' || expense.status === filter

    const matchesGroup =
      groupFilter === 'All Groups' || expense.group === groupFilter

    return matchesSearch && matchesStatus && matchesGroup
  })

  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  )

  const youPaid = expenses
    .filter((expense) => expense.status === 'You paid')
    .reduce((sum, expense) => sum + expense.amount, 0)

  const youOwe = expenses
    .filter((expense) => expense.status === 'You owe')
    .reduce((sum, expense) => sum + expense.amount, 0)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Expenses
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Track and manage all your group expenses.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <Receipt size={20} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Recorded</p>
              <h2 className="text-xl font-bold text-slate-900">
                ₹{totalExpenses.toLocaleString('en-IN')}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <ArrowDownLeft size={20} />
            </div>
            <div>
              <p className="text-sm text-slate-500">You Paid</p>
              <h2 className="text-xl font-bold text-emerald-600">
                ₹{youPaid.toLocaleString('en-IN')}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-rose-50 p-3 text-rose-600">
              <ArrowUpRight size={20} />
            </div>
            <div>
              <p className="text-sm text-slate-500">You Owe</p>
              <h2 className="text-xl font-bold text-rose-600">
                ₹{youOwe.toLocaleString('en-IN')}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search expenses..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Group Filter */}
          <select
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
          >
            <option>All Groups</option>
            <option>Weekend Trip</option>
            <option>Flat Expenses</option>
            <option>College Friends</option>
          </select>
        </div>

        {/* Status Filters */}
        <div className="mt-4 flex flex-wrap gap-2">
          {['All', 'You paid', 'You owe'].map((option) => (
            <button
              key={option}
              onClick={() => setFilter(option)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === option
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Expense List */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={18} className="text-indigo-600" />
            <h2 className="font-semibold text-slate-900">
              Expense History
            </h2>
          </div>
        </div>

        {filteredExpenses.length === 0 ? (
          <div className="p-12 text-center">
            <Receipt size={40} className="mx-auto text-slate-300" />
            <h3 className="mt-3 font-semibold text-slate-700">
              No expenses found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredExpenses.map((expense) => (
              <div
                key={expense.id}
                className="flex flex-col gap-3 px-5 py-4 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Receipt size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {expense.title}
                    </h3>

                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span>{expense.group}</span>
                      <span>•</span>
                      <span>{expense.category}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <CalendarDays size={12} />
                        {expense.date}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="text-right">
                    <p className="font-bold text-slate-900">
                      ₹{expense.amount.toLocaleString('en-IN')}
                    </p>
                    <p className="text-xs text-slate-500">
                      Paid by {expense.paidBy}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      expense.status === 'You paid'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {expense.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-slate-400">
        Demo data — expenses will be connected to your backend later.
      </p>
    </div>
  )
}

export default Expenses
