
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Users,
} from 'lucide-react'

const stats = [
  {
    title: 'Total Group Spending',
    value: '₹12,450',
    description: 'Across all your groups',
    icon: Wallet,
    color: 'bg-[#F3DDE2] text-[#A61D36]',
  },
  {
    title: 'You Owe',
    value: '₹2,350',
    description: 'Pending payments',
    icon: ArrowUpRight,
    color: 'bg-[#F3DDE2] text-[#A61D36]',
  },
  {
    title: 'You Are Owed',
    value: '₹4,800',
    description: 'Others owe you',
    icon: ArrowDownLeft,
    color: 'bg-[#F3DDE2] text-[#A61D36]',
  },
  {
    title: 'Active Groups',
    value: '4',
    description: 'Groups you participate in',
    icon: Users,
    color: 'bg-[#F3DDE2] text-[#A61D36]',
  },
]

function Overview() {
  return (
    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon

        return (
          <div
            key={stat.title}
            className="min-w-0 rounded-2xl border border-[#E8D9DD] bg-[#FFFDFD] p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#967780]">
                  {stat.title}
                </p>

                <h3 className="mt-3 break-words text-2xl font-bold tracking-tight text-[#35141C] sm:text-3xl">
                  {stat.value}
                </h3>
              </div>

              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.color}`}
              >
                <Icon size={20} />
              </div>
            </div>

            <p className="mt-3 text-xs text-[#967780] sm:text-sm">
              {stat.description}
            </p>
          </div>
        )
      })}
    </div>
  )
}

export default Overview
