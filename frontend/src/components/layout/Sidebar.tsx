
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  Receipt,
  ArrowLeftRight,
  ChartNoAxesColumnIncreasing,
  Bot,
  Bell,
  Settings,
  Wallet,
  X,
} from 'lucide-react'

type SidebarProps = {
  isOpen: boolean
  onClose: () => void
}

const navigation = [
  { name: 'Overview', path: '/', icon: LayoutDashboard },
  { name: 'My Groups', path: '/groups', icon: Users },
  { name: 'Expenses', path: '/expenses', icon: Receipt },
  { name: 'Balances', path: '/balances', icon: ArrowLeftRight },
  { name: 'Reports', path: '/reports', icon: ChartNoAxesColumnIncreasing },
  { name: 'AI Assistant', path: '/assistant', icon: Bot },
]

function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-600 p-2.5 text-white">
              <Wallet size={22} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">Splitwise</h1>
              <p className="text-xs text-slate-400">Expense Manager</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          {navigation.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            )
          })}
        </nav>

        <div className="space-y-1 border-t border-slate-100 px-4 py-4">
          <NavLink
            to="/notifications"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-50'
              }`
            }
          >
            <Bell size={19} />
            Notifications
          </NavLink>

          <NavLink
            to="/settings"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-50'
              }`
            }
          >
            <Settings size={19} />
            Settings
          </NavLink>
        </div>

        <div className="border-t border-slate-100 p-4">
          <div className="flex items-center gap-3 rounded-xl p-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
              S
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">
                Student
              </p>
              <p className="truncate text-xs text-slate-500">
                Personal account
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
