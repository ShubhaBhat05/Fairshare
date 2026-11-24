
import { NavLink } from 'react-router-dom'
import { useState } from 'react'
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
  LogOut,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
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
  const navigate = useNavigate()
  const { logout } = useAuth()
const handleLogout = () => {
  logout()
  onClose()
  navigate('/login')
}
const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 flex-col border-r border-[#4A1820] bg-[#3B0710] transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#D7263D] p-2.5 text-white">
              <Wallet size={22} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Splitwise</h1>
              <p className="text-xs text-[#C99DA5]">Expense Manager</p>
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
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-[#C99DA5]">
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
  ? 'bg-[#651522] text-white border-l-4 border-[#D7263D]'
  : 'text-[#E8CDD2] hover:bg-[#50111C] hover:text-white'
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


        </div>

       <div className="relative border-t border-slate-100 p-4">
  <button
    onClick={() => setProfileMenuOpen(!profileMenuOpen)}
    className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition hover:bg-slate-50"
  >
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D7263D] font-semibold text-white">
      S
    </div>

    <div className="min-w-0 flex-1">
      <p className="text-sm font-semibold text-white">
        Student
      </p>
      <p className="truncate text-xs text-[#C99DA5]">
        Personal account
      </p>
    </div>
  </button>

  {profileMenuOpen && (
    <div className="absolute bottom-full left-3 right-3 mb-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
      <button
        onClick={() => {
          setProfileMenuOpen(false)
          onClose()
          navigate('/settings')
        }}
        className="flex w-full items-center gap-3 px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-50"
      >
        <Settings size={18} />
        Settings
      </button>

      <div className="border-t border-slate-100" />

      <button
        onClick={handleLogout}
        className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-600 transition hover:bg-red-50"
      >
        <LogOut size={18} />
        Log out
      </button>
    </div>
  )}
</div>
      </aside>
    </>
  )
}

export default Sidebar
