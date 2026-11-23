
import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import DashboardHeader from './DashboardHeader'
import Overview from '../../pages/Overview'
import SpendingChart from '../../pages/SpendingChart'
import DashboardSections from '../../pages/DashboardSections'
import Expenses from '../../pages/Expenses'
import Balances from '../../pages/Balances'
import Reports from '../../pages/Reports'
import Assistant from '../../pages/Assistant'
import ExpenseModal from '../ui/ExpenseModal'
import { Menu } from 'lucide-react'
import Groups from '../../pages/Groups'
import Notifications from '../../pages/Notifications'
import Settings from '../../pages/Settings'
import Login from '../../pages/Login'
import Register from '../../pages/Register'
import ForgotPassword from '../../pages/ForgotPassword'
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8">
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      <p className="mt-2 text-sm text-slate-500">
        This section is under development.
      </p>
    </div>
  )
}

function DashboardPage() {
  return (
    <>
      <Overview />
      <SpendingChart />
      <DashboardSections />
    </>
  )
}

function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [showExpenseModal, setShowExpenseModal] = useState(false)
  const location = useLocation()

  if (location.pathname === '/login') {
    return <Login />
  }

  if (location.pathname === '/register') {
    return <Register />
  }
  if (location.pathname === '/forgot-password') {
  return <ForgotPassword />
}
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="lg:ml-64">
        <div className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
          >
            <Menu size={20} />
          </button>
          <span className="font-semibold text-slate-900">
            Expense Splitter
          </span>
        </div>

        <DashboardHeader
          onAddExpense={() => setShowExpenseModal(true)}
        />

        <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/balances" element={<Balances />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/assistant" element={<Assistant />} />
            <Route path="/groups" element={<Groups />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>

      <ExpenseModal
        isOpen={showExpenseModal}
        onClose={() => setShowExpenseModal(false)}
      />
    </div>
  )
}

export default MainLayout
