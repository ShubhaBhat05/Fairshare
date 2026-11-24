
import { useState } from 'react'
import {
  ArrowRight,
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Wallet,
} from 'lucide-react'

type BalanceItem = {
  id: number
  name: string
  group: string
  amount: number
  type: 'owe' | 'owed'
  avatar: string
}

const balanceItems: BalanceItem[] = [
  {
    id: 1,
    name: 'Rahul',
    group: 'Weekend Trip',
    amount: 850,
    type: 'owe',
    avatar: 'R',
  },
  {
    id: 2,
    name: 'Ananya',
    group: 'College Friends',
    amount: 1200,
    type: 'owed',
    avatar: 'A',
  },
  {
    id: 3,
    name: 'Karan',
    group: 'Weekend Trip',
    amount: 650,
    type: 'owe',
    avatar: 'K',
  },
  {
    id: 4,
    name: 'Sneha',
    group: 'Flat Expenses',
    amount: 2400,
    type: 'owed',
    avatar: 'S',
  },
  {
    id: 5,
    name: 'Meera',
    group: 'College Friends',
    amount: 500,
    type: 'owe',
    avatar: 'M',
  },
]

type Settlement = {
  id: number
  from: string
  to: string
  amount: number
  group: string
  status: 'Pending' | 'Completed'
}

const initialSettlements: Settlement[] = [
  {
    id: 1,
    from: 'Rahul',
    to: 'Student',
    amount: 850,
    group: 'Weekend Trip',
    status: 'Pending',
  },
  {
    id: 2,
    from: 'Student',
    to: 'Ananya',
    amount: 1200,
    group: 'College Friends',
    status: 'Completed',
  },
  {
    id: 3,
    from: 'Karan',
    to: 'Student',
    amount: 650,
    group: 'Weekend Trip',
    status: 'Pending',
  },
]

function Balances() {
  const [settlements, setSettlements] = useState(initialSettlements)
  const [activeFilter, setActiveFilter] = useState('All')

  const youOwe = balanceItems
    .filter((item) => item.type === 'owe')
    .reduce((sum, item) => sum + item.amount, 0)

  const youAreOwed = balanceItems
    .filter((item) => item.type === 'owed')
    .reduce((sum, item) => sum + item.amount, 0)

  const netBalance = youAreOwed - youOwe

  const filteredSettlements = settlements.filter((item) =>
    activeFilter === 'All' ? true : item.status === activeFilter,
  )

  const markCompleted = (id: number) => {
    setSettlements((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'Completed' } : item,
      ),
    )
  }

  const formatAmount = (amount: number) =>
    `₹${amount.toLocaleString('en-IN')}`

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#35141C]">
          Balances
        </h1>
        <p className="mt-1 text-sm text-[#967780]">
          See who owes whom and track group settlements.
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[#E8D9DD] bg-[#FFFDFD] p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#F3DDE2] p-3 text-[#A61D36]">
              <ArrowUpRight size={20} />
            </div>
            <div>
              <p className="text-sm text-[#967780]">You Owe</p>
              <p className="mt-1 text-xl font-bold text-[#A61D36]">
                {formatAmount(youOwe)}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#967780]">
            Your outstanding debts
          </p>
        </div>

        <div className="rounded-2xl border border-[#E8D9DD] bg-[#FFFDFD] p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#F3DDE2] p-3 text-[#A61D36]">
              <ArrowDownLeft size={20} />
            </div>
            <div>
              <p className="text-sm text-[#967780]">You Are Owed</p>
              <p className="mt-1 text-xl font-bold text-[#A61D36]">
                {formatAmount(youAreOwed)}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#967780]">
            Money others owe you
          </p>
        </div>

        <div className="rounded-2xl border border-[#E8D9DD] bg-[#FFFDFD] p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#F3DDE2] p-3 text-[#A61D36]">
              <Wallet size={20} />
            </div>
            <div>
              <p className="text-sm text-[#967780]">Net Balance</p>
              <p
                className={`mt-1 text-xl font-bold ${
                  netBalance >= 0
                    ? 'text-[#A61D36]'
                    : 'text-[#A61D36]'
                }`}
              >
                {netBalance >= 0 ? '+' : '-'}
                {formatAmount(Math.abs(netBalance))}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#967780]">
            Overall balance across groups
          </p>
        </div>
      </div>

      {/* Individual Balances */}
      <div className="rounded-2xl border border-[#E8D9DD] bg-[#FFFDFD] shadow-sm">
        <div className="border-b border-[#E8D9DD] px-5 py-4">
          <h2 className="font-semibold text-[#35141C]">
            Individual Balances
          </h2>
          <p className="mt-1 text-sm text-[#967780]">
            Your outstanding balances with group members.
          </p>
        </div>

        <div className="divide-y divide-[#E8D9DD]">
          {balanceItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F3DDE2] font-semibold text-[#A61D36]">
                  {item.avatar}
                </div>
                <div>
                  <h3 className="font-semibold text-[#35141C]">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#967780]">{item.group}</p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end sm:gap-4">
                <div className="text-right">
                  <p className="text-sm font-semibold text-[#A61D36]">
                    {item.type === 'owe' ? 'You owe' : 'Owes you'}
                  </p>
                  <p className="font-bold text-[#35141C]">
                    {formatAmount(item.amount)}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F3DDE2] p-2 text-[#A61D36]">
                  {item.type === 'owe' ? (
                    <ArrowUpRight size={20} />
                  ) : (
                    <ArrowDownLeft size={20} />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Settlement History */}
      <div className="overflow-hidden rounded-2xl border border-[#E8D9DD] bg-[#FFFDFD] shadow-sm">
        <div className="border-b border-[#E8D9DD] px-5 py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-[#35141C]">
                Settlement History
              </h2>
              <p className="mt-1 text-sm text-[#967780]">
                Track payments between group members.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', 'Pending', 'Completed'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-3 py-2 text-xs font-medium transition ${
                    activeFilter === filter
                      ? 'bg-[#A61D36] text-white'
                      : 'border border-[#E8D9DD] bg-[#FFFDFD] text-[#765C63] hover:bg-[#F3DDE2]'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredSettlements.length === 0 ? (
          <div className="p-10 text-center">
            <Clock size={36} className="mx-auto text-[#D8BFC5]" />
            <p className="mt-3 font-medium text-[#765C63]">
              No settlements found
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E8D9DD]">
            {filteredSettlements.map((settlement) => (
              <div
                key={settlement.id}
                className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[#35141C]">
                      {settlement.from}
                    </span>
                    <ArrowRight size={16} className="text-[#967780]" />
                    <span className="font-semibold text-[#35141C]">
                      {settlement.to}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#967780]">
                    {settlement.group}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="text-right">
                    <p className="font-bold text-[#35141C]">
                      {formatAmount(settlement.amount)}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium ${
                        settlement.status === 'Completed'
                          ? 'text-[#7A2637]'
                          : 'text-[#A61D36]'
                      }`}
                    >
                      {settlement.status === 'Completed' ? (
                        <CheckCircle2 size={14} />
                      ) : (
                        <Clock size={14} />
                      )}
                      {settlement.status}
                    </span>
                  </div>

                  {settlement.status === 'Pending' && (
                    <button
                      onClick={() => markCompleted(settlement.id)}
                      className="rounded-xl bg-[#A61D36] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#86172B]"
                    >
                      Mark Completed
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-[#967780]">
        Demo balances and settlements. Mark Completed only changes local demo state; it does not transfer money.
      </p>
    </div>
  )
}

export default Balances
