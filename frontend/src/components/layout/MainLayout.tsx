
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
    <div className="min-h-screen bg-[#F8F3F4]">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="min-h-screen bg-[#F8F3F4] lg:ml-64">
        <div className="sticky top-0 z-30 flex items-center gap-3 border-b border-[#E8D9DD] bg-[#FFFDFD] px-4 py-3 lg:hidden">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="rounded-lg p-2 text-[#7A2637] hover:bg-[#F3DDE2]"
          >
            <Menu size={20} />
          </button>

          <span className="font-semibold text-[#262126]">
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
