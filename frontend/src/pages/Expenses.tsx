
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
        <h1 className="text-2xl font-bold text-[#35141C]">
          Expenses
        </h1>
        <p className="mt-1 text-sm text-[#967780]">
          Track and manage all your group expenses.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E8D9DD] bg-[#FFFDFD] p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#F3DDE2] p-3 text-[#A61D36]">
              <Receipt size={20} />
            </div>
            <div>
              <p className="text-sm text-[#967780]">Total Recorded</p>
              <h2 className="text-xl font-bold text-[#35141C]">
                ₹{totalExpenses.toLocaleString('en-IN')}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E8D9DD] bg-[#FFFDFD] p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#F3DDE2] p-3 text-[#A61D36]">
              <ArrowDownLeft size={20} />
            </div>
            <div>
              <p className="text-sm text-[#967780]">You Paid</p>
              <h2 className="text-xl font-bold text-[#A61D36]">
                ₹{youPaid.toLocaleString('en-IN')}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E8D9DD] bg-[#FFFDFD] p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#F3DDE2] p-3 text-[#A61D36]">
              <ArrowUpRight size={20} />
            </div>
            <div>
              <p className="text-sm text-[#967780]">You Owe</p>
              <h2 className="text-xl font-bold text-[#A61D36]">
                ₹{youOwe.toLocaleString('en-IN')}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-[#E8D9DD] bg-[#FFFDFD] p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#967780]"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search expenses..."
              className="w-full rounded-xl border border-[#E8D9DD] bg-[#FFFDFD] py-3 pl-10 pr-4 text-[#35141C] outline-none transition focus:border-[#A61D36] focus:ring-2 focus:ring-[#F3DDE2]"
            />
          </div>

          {/* Group Filter */}
          <select
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value)}
            className="rounded-xl border border-[#E8D9DD] bg-[#FFFDFD] px-4 py-3 text-sm text-[#35141C] outline-none transition focus:border-[#A61D36]"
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
                  ? 'bg-[#A61D36] text-white'
                  : 'border border-[#E8D9DD] bg-[#FFFDFD] text-[#765C63] hover:bg-[#F3DDE2]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Expense List */}
      <div className="overflow-hidden rounded-2xl border border-[#E8D9DD] bg-[#FFFDFD] shadow-sm">
        <div className="border-b border-[#E8D9DD] px-5 py-4">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={18} className="text-[#A61D36]" />
            <h2 className="font-semibold text-[#35141C]">
              Expense History
            </h2>
          </div>
        </div>

        {filteredExpenses.length === 0 ? (
          <div className="p-12 text-center">
            <Receipt size={40} className="mx-auto text-[#D8BFC5]" />
            <h3 className="mt-3 font-semibold text-[#35141C]">
              No expenses found
            </h3>
            <p className="mt-1 text-sm text-[#967780]">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E8D9DD]">
            {filteredExpenses.map((expense) => (
              <div
                key={expense.id}
                className="flex flex-col gap-3 px-5 py-4 transition hover:bg-[#FAF3F5] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3DDE2] text-[#A61D36]">
                    <Receipt size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#35141C]">
                      {expense.title}
                    </h3>

                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#967780]">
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
                    <p className="font-bold text-[#35141C]">
                      ₹{expense.amount.toLocaleString('en-IN')}
                    </p>
                    <p className="text-xs text-[#967780]">
                      Paid by {expense.paidBy}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      expense.status === 'You paid'
                        ? 'bg-[#F3DDE2] text-[#7A2637]'
                        : 'bg-[#F3DDE2] text-[#A61D36]'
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

      <p className="text-xs text-[#967780]">
        Demo data — expenses will be connected to your backend later.
      </p>
    </div>
  )
}

export default Expenses
