
import { useState } from 'react'
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  Receipt,
  ArrowLeftRight,
  Users,
  Info,
} from 'lucide-react'

type NotificationItem = {
  id: number
  title: string
  message: string
  time: string
  type: 'expense' | 'settlement' | 'group' | 'system'
  read: boolean
}

const initialNotifications: NotificationItem[] = [
  {
    id: 1,
    title: 'New expense added',
    message: 'Rahul added Dinner at Empire for ₹1,200 in Weekend Trip.',
    time: '10 minutes ago',
    type: 'expense',
    read: false,
  },
  {
    id: 2,
    title: 'Settlement completed',
    message: 'Ananya marked her payment of ₹1,200 as completed.',
    time: '2 hours ago',
    type: 'settlement',
    read: false,
  },
  {
    id: 3,
    title: 'Group invitation',
    message: 'You were added to Office Lunch.',
    time: 'Yesterday',
    type: 'group',
    read: false,
  },
  {
    id: 4,
    title: 'Expense updated',
    message: 'The Grocery expense in Flat Expenses was updated.',
    time: 'Yesterday',
    type: 'expense',
    read: true,
  },
  {
    id: 5,
    title: 'Welcome!',
    message: 'Welcome to your Expense Splitter. Start creating groups and tracking expenses.',
    time: '2 days ago',
    type: 'system',
    read: true,
  },
]

function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications)
  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  const unreadCount = notifications.filter((item) => !item.read).length

  const displayedNotifications = notifications.filter((item) =>
    filter === 'all' ? true : !item.read,
  )

  const markAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item)),
    )
  }

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, read: true })),
    )
  }

  const deleteNotification = (id: number) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id))
  }

  const clearAll = () => {
    setNotifications([])
  }

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'expense':
        return Receipt
      case 'settlement':
        return ArrowLeftRight
      case 'group':
        return Users
      default:
        return Info
    }
  }

  const getIconStyle = (type: NotificationItem['type']) => {
    switch (type) {
      case 'expense':
        return 'bg-indigo-100 text-indigo-600'
      case 'settlement':
        return 'bg-emerald-100 text-emerald-600'
      case 'group':
        return 'bg-amber-100 text-amber-600'
      default:
        return 'bg-slate-100 text-slate-600'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Notifications
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Stay updated on expenses, groups and settlements.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCheck size={17} />
            Mark all read
          </button>

          <button
            onClick={clearAll}
            disabled={notifications.length === 0}
            className="flex items-center gap-2 rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 size={17} />
            Clear all
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
            <Bell size={20} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Unread notifications</p>
            <h3 className="text-2xl font-bold text-slate-900">
              {unreadCount}
            </h3>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
            filter === 'all'
              ? 'bg-indigo-600 text-white'
              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          All ({notifications.length})
        </button>

        <button
          onClick={() => setFilter('unread')}
          className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
            filter === 'unread'
              ? 'bg-indigo-600 text-white'
              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {/* Notification list */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {displayedNotifications.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {displayedNotifications.map((notification) => {
              const Icon = getIcon(notification.type)

              return (
                <div
                  key={notification.id}
                  className={`flex gap-4 p-5 transition hover:bg-slate-50 sm:p-6 ${
                    !notification.read ? 'bg-indigo-50/30' : ''
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${getIconStyle(notification.type)}`}
                  >
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-slate-900">
                        {notification.title}
                      </h3>

                      {!notification.read && (
                        <span className="h-2 w-2 rounded-full bg-indigo-600" />
                      )}
                    </div>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {notification.message}
                    </p>

                    <p className="mt-2 text-xs text-slate-400">
                      {notification.time}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {!notification.read && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-indigo-600 hover:bg-indigo-50"
                        >
                          <Check size={14} />
                          Mark read
                        </button>
                      )}

                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <Bell className="mx-auto text-slate-300" size={38} />
            <h3 className="mt-4 font-semibold text-slate-900">
              {filter === 'unread' ? 'All caught up!' : 'No notifications'}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              {filter === 'unread'
                ? 'You have no unread notifications.'
                : 'Your notifications will appear here.'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Notifications
