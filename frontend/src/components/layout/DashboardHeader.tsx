
import { useState } from 'react'
import { Plus, Search, Bell, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

type DashboardHeaderProps = {
  onAddExpense: () => void
}

const recentNotifications = [
  {
    title: 'New expense added',
    message: 'Rahul added Dinner at Empire for ₹1,200 in Weekend Trip.',
    time: '10 minutes ago',
  },
  {
    title: 'Settlement completed',
    message: 'Ananya marked her payment of ₹1,200 as completed.',
    time: '2 hours ago',
  },
  {
    title: 'Group invitation',
    message: 'You were added to Office Lunch.',
    time: 'Yesterday',
  },
]

function DashboardHeader({ onAddExpense }: DashboardHeaderProps) {
  const navigate = useNavigate()
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  return (
    <div className="mb-8 flex flex-col gap-4 rounded-b-2xl border-b border-[#E8D9DD] bg-[#FFFDFD] px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
      <div>
        <p className="text-sm text-[#967780]">Workspace / Overview</p>

        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#35141C]">
          Welcome back!
        </h2>

        <p className="mt-1 text-sm text-[#967780]">
          Here's your group expense overview.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          aria-label="Search"
          className="rounded-xl border border-[#E8D9DD] bg-[#F8F3F4] p-3 text-[#7A2637] transition hover:bg-[#F1E5E8]"
        >
          <Search size={19} />
        </button>

        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
            className="relative rounded-xl border border-[#E8D9DD] bg-[#F8F3F4] p-3 text-[#7A2637] transition hover:bg-[#F1E5E8]"
          >
            <Bell size={19} />

            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#A61D36] text-[10px] font-bold text-white">
              3
            </span>
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 top-full z-50 mt-3 w-80 overflow-hidden rounded-2xl border border-[#E8D9DD] bg-[#FFFDFD] shadow-xl sm:w-96">
              <div className="flex items-center justify-between border-b border-[#E8D9DD] px-4 py-4">
                <h3 className="font-semibold text-[#35141C]">
                  Notifications
                </h3>

                <span className="rounded-full bg-[#F3DDE2] px-2 py-1 text-xs font-medium text-[#A61D36]">
                  3 unread
                </span>
              </div>

              <div className="max-h-96 overflow-y-auto">
                {recentNotifications.map((notification, index) => (
                  <div
                    key={index}
                    className="border-b border-[#F0E5E8] px-4 py-4 transition hover:bg-[#F8F3F4]"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#A61D36]" />

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#35141C]">
                          {notification.title}
                        </p>

                        <p className="mt-1 text-sm text-[#765C63]">
                          {notification.message}
                        </p>

                        <p className="mt-2 text-xs text-[#A58B92]">
                          {notification.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  setNotificationsOpen(false)
                  navigate('/notifications')
                }}
                className="flex w-full items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#A61D36] transition hover:bg-[#F3DDE2]"
              >
                View all notifications
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>

        <button
          onClick={onAddExpense}
          className="flex items-center gap-2 rounded-xl bg-[#A61D36] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#86172B]"
        >
          <Plus size={18} />
          <span>Add Expense</span>
        </button>
      </div>
    </div>
  )
}

export default DashboardHeader
