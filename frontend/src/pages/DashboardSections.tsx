import { useState } from 'react'
import {
  ArrowUpRight,
  ArrowDownLeft,
  Users,
  Plus,
  X,
  Wallet,
  Receipt,
  UserPlus,
} from 'lucide-react'

type Group = {
  name: string
  members: number
  amount: string
  color: string
  initials: string
  memberNames: string[]
}

const groups: Group[] = [
  {
    name: 'Weekend Trip',
    members: 5,
    amount: '₹8,450',
    color: 'bg-indigo-500',
    initials: 'WT',
    memberNames: ['Student', 'Rahul', 'Ananya', 'Karan', 'Priya'],
  },
  {
    name: 'Flat Expenses',
    members: 4,
    amount: '₹12,200',
    color: 'bg-emerald-500',
    initials: 'FE',
    memberNames: ['Student', 'Rohit', 'Aman', 'Sneha'],
  },
  {
    name: 'College Friends',
    members: 6,
    amount: '₹5,680',
    color: 'bg-violet-500',
    initials: 'CF',
    memberNames: ['Student', 'Rahul', 'Ananya', 'Meera', 'Arjun', 'Kavya'],
  },
]

const activities = [
  {
    title: 'Dinner at Empire',
    group: 'Weekend Trip',
    person: 'You paid',
    amount: '₹1,200',
    type: 'paid',
    date: 'Today',
  },
  {
    title: 'Cab to campus',
    group: 'College Friends',
    person: 'Rahul paid',
    amount: '₹450',
    type: 'received',
    date: 'Yesterday',
  },
  {
    title: 'Groceries',
    group: 'Flat Expenses',
    person: 'You paid',
    amount: '₹2,100',
    type: 'paid',
    date: 'Yesterday',
  },
  {
    title: 'Movie tickets',
    group: 'College Friends',
    person: 'Ananya paid',
    amount: '₹800',
    type: 'received',
    date: '2 days ago',
  },
]

function DashboardSections() {
  const [showGroupModal, setShowGroupModal] = useState(false)
  const [groupName, setGroupName] = useState('')
  const [groupList, setGroupList] = useState<Group[]>(groups)
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null)
  const [showMemberModal, setShowMemberModal] = useState(false)
  const [memberName, setMemberName] = useState('')

  const handleCreateGroup = () => {
    if (!groupName.trim()) return

    const newGroup: Group = {
      name: groupName.trim(),
      members: 1,
      amount: '₹0',
      color: 'bg-blue-500',
      initials: groupName.trim().substring(0, 2).toUpperCase(),
      memberNames: ['Student'],
    }

    setGroupList((prev) => [newGroup, ...prev])
    setGroupName('')
    setShowGroupModal(false)
  }

  const handleAddMember = () => {
    if (!memberName.trim() || !selectedGroup) return

    setGroupList((prev) =>
      prev.map((group) =>
        group.name === selectedGroup
          ? {
              ...group,
              memberNames: [...group.memberNames, memberName.trim()],
              members: group.memberNames.length + 1,
            }
          : group,
      ),
    )

    setMemberName('')
    setShowMemberModal(false)
  }

  const currentGroup = groupList.find(
    (group) => group.name === selectedGroup,
  )

  return (
    <>
      {selectedGroup && currentGroup ? (
        <div className="mt-8 space-y-6">
          {/* Group Header */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <button
              onClick={() => setSelectedGroup(null)}
              className="mb-6 rounded-lg px-3 py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50"
            >
              ← Back to Dashboard
            </button>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl text-lg font-bold text-white ${currentGroup.color}`}
                >
                  {currentGroup.initials}
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    {currentGroup.name}
                  </h2>

                  <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                    <Users size={16} />
                    {currentGroup.memberNames.length} members
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowMemberModal(true)}
                className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                <UserPlus size={18} />
                Add Member
              </button>
            </div>
          </section>

          {/* Group Summary */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                  <Wallet size={20} />
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Total Group Expenses
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900">
                    {currentGroup.amount}
                  </h3>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                  <Users size={20} />
                </div>

                <div>
                  <p className="text-sm text-slate-500">Group Members</p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900">
                    {currentGroup.memberNames.length}
                  </h3>
                </div>
              </div>
            </div>
          </div>

          {/* Members Section */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Members
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  People in this group
                </p>
              </div>

              <div className="rounded-xl bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700">
                {currentGroup.memberNames.length} Members
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {currentGroup.memberNames.map((name, index) => (
                <div
                  key={`${name}-${index}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 p-4 transition hover:bg-slate-50"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                      index === 0
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {name.substring(0, 1).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {index === 0 ? 'Group creator' : 'Group member'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Group Expenses */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-slate-100 p-3 text-slate-600">
                <Receipt size={20} />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Group Expenses
                </h3>
                <p className="text-sm text-slate-500">
                  Expenses associated with this group
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 px-6 py-12 text-center">
              <Receipt size={35} className="text-slate-300" />

              <p className="mt-4 font-medium text-slate-700">
                No expenses yet
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Expenses added to this group will appear here.
              </p>
            </div>
          </section>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
          {/* Groups */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Your Groups
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Manage shared expenses
                </p>
              </div>

              <button
                onClick={() => setShowGroupModal(true)}
                className="flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
              >
                <Plus size={16} />
                New Group
              </button>
            </div>

            <div className="space-y-4">
              {groupList.map((group) => (
                <div
                  key={group.name}
                  onClick={() => setSelectedGroup(group.name)}
                  className="flex cursor-pointer flex-col gap-3 rounded-xl border border-slate-100 p-4 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl text-sm font-semibold text-white ${group.color}`}
                    >
                      {group.initials}
                    </div>

                    <div className="min-w-0">
                      <p className="break-words font-medium text-slate-900">
                        {group.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {group.memberNames.length} members
                      </p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="font-semibold text-slate-900">
                      {group.amount}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Total expenses
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-5 w-full rounded-lg py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50">
              View all groups
            </button>
          </section>

          {/* Recent Activity */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Recent Activity
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Latest transactions across your groups
              </p>
            </div>

            <div className="space-y-4">
              {activities.map((activity, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                        activity.type === 'paid'
                          ? 'bg-red-50 text-red-600'
                          : 'bg-emerald-50 text-emerald-600'
                      }`}
                    >
                      {activity.type === 'paid' ? (
                        <ArrowUpRight size={19} />
                      ) : (
                        <ArrowDownLeft size={19} />
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900">
                        {activity.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {activity.group} · {activity.person}
                      </p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <p
                      className={`text-sm font-semibold ${
                        activity.type === 'paid'
                          ? 'text-red-600'
                          : 'text-emerald-600'
                      }`}
                    >
                      {activity.type === 'paid' ? '-' : '+'}
                      {activity.amount}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {activity.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-5 w-full rounded-lg py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50">
              View all activity
            </button>
          </section>
        </div>
      )}

      {/* Create Group Modal */}
      {showGroupModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">
                Create New Group
              </h2>

              <button
                onClick={() => setShowGroupModal(false)}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleCreateGroup()
              }}
            >
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Group Name
              </label>

              <input
                type="text"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                placeholder="e.g. Goa Trip, Flat Expenses"
                maxLength={50}
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />

              <p className="mt-2 text-xs text-slate-400">
                You can add members after creating the group.
              </p>

              <button
                type="submit"
                className="mt-6 w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Create Group
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Member Modal */}
      {showMemberModal && selectedGroup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">
                Add Member
              </h2>

              <button
                onClick={() => setShowMemberModal(false)}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleAddMember()
              }}
            >
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Member Name
              </label>

              <input
                type="text"
                value={memberName}
                onChange={(e) => setMemberName(e.target.value)}
                placeholder="Enter member name"
                maxLength={50}
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />

              <p className="mt-2 text-xs text-slate-400">
                This member is currently added locally. Backend integration will
                be connected later.
              </p>

              <button
                type="submit"
                className="mt-6 w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Add Member
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default DashboardSections