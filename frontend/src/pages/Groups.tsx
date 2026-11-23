
import { useState } from 'react'
import {
  Users,
  Plus,
  Search,
  ArrowRight,
  Wallet,
  X,
} from 'lucide-react'

type Group = {
  id: number
  name: string
  description: string
  members: string[]
  totalSpent: number
  color: string
  initials: string
}

const initialGroups: Group[] = [
  {
    id: 1,
    name: 'Weekend Trip',
    description: 'Our trip expenses and activities',
    members: ['You', 'Rahul', 'Ananya', 'Karan', 'Priya'],
    totalSpent: 8450,
    color: 'bg-indigo-100 text-indigo-700',
    initials: 'WT',
  },
  {
    id: 2,
    name: 'Flat Expenses',
    description: 'Monthly shared apartment expenses',
    members: ['You', 'Rohit', 'Aman', 'Sneha'],
    totalSpent: 12200,
    color: 'bg-emerald-100 text-emerald-700',
    initials: 'FE',
  },
  {
    id: 3,
    name: 'College Friends',
    description: 'Expenses with our college friends',
    members: ['You', 'Rahul', 'Ananya', 'Meera', 'Arjun', 'Kavya'],
    totalSpent: 5680,
    color: 'bg-violet-100 text-violet-700',
    initials: 'CF',
  },
  {
    id: 4,
    name: 'Office Lunch',
    description: 'Lunch and snacks together',
    members: ['You', 'Aarav', 'Nisha'],
    totalSpent: 2350,
    color: 'bg-amber-100 text-amber-700',
    initials: 'OL',
  },
]

const formatCurrency = (amount: number) =>
  `₹${amount.toLocaleString('en-IN')}`

function Groups() {
  const [groups, setGroups] = useState(initialGroups)
  const [search, setSearch] = useState('')
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [groupName, setGroupName] = useState('')
  const [groupDescription, setGroupDescription] = useState('')

  const filteredGroups = groups.filter((group) =>
    group.name.toLowerCase().includes(search.toLowerCase()),
  )

  const createGroup = () => {
    if (!groupName.trim()) return

    const newGroup: Group = {
      id: Date.now(),
      name: groupName.trim(),
      description: groupDescription.trim() || 'New expense group',
      members: ['You'],
      totalSpent: 0,
      color: 'bg-sky-100 text-sky-700',
      initials: groupName
        .trim()
        .split(' ')
        .map((word) => word[0])
        .join('')
        .substring(0, 2)
        .toUpperCase(),
    }

    setGroups((prev) => [newGroup, ...prev])
    setGroupName('')
    setGroupDescription('')
    setShowCreateModal(false)
  }

  if (selectedGroup) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedGroup(null)}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          ← Back to groups
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-bold ${selectedGroup.color}`}
            >
              {selectedGroup.initials}
            </div>

            <div className="flex-1">
              <h2 className="text-2xl font-bold text-slate-900">
                {selectedGroup.name}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {selectedGroup.description}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Total group spending</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                {formatCurrency(selectedGroup.totalSpent)}
              </h3>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Group members</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                {selectedGroup.members.length}
              </h3>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="font-semibold text-slate-900">Members</h3>

            <div className="mt-4 space-y-3">
              {selectedGroup.members.map((member, index) => (
                <div
                  key={`${member}-${index}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 p-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                    {member[0].toUpperCase()}
                  </div>

                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {member}
                    </p>
                    <p className="text-xs text-slate-500">
                      {index === 0 ? 'Group member' : 'Member'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-dashed border-slate-200 p-6 text-center">
            <Wallet className="mx-auto text-slate-400" size={30} />
            <h3 className="mt-3 font-medium text-slate-900">
              Group expenses
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Expense history for this group will appear here.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">My Groups</h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage shared expenses with your friends and groups.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <Plus size={18} />
          Create Group
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search your groups..."
          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      {/* Groups summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total groups</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {groups.length}
          </h3>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Combined group spending</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {formatCurrency(
              groups.reduce((total, group) => total + group.totalSpent, 0),
            )}
          </h3>
        </div>
      </div>

      {/* Group cards */}
      {filteredGroups.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredGroups.map((group) => (
            <button
              key={group.id}
              onClick={() => setSelectedGroup(group)}
              className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl font-bold ${group.color}`}
                >
                  {group.initials}
                </div>

                <ArrowRight
                  size={18}
                  className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
                />
              </div>

              <h3 className="mt-5 font-semibold text-slate-900">
                {group.name}
              </h3>

              <p className="mt-1 min-h-10 text-sm text-slate-500">
                {group.description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
                <Users size={16} />
                {group.members.length} members
              </div>

              <div className="mt-4 border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-500">Total spent</p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  {formatCurrency(group.totalSpent)}
                </p>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <Users className="mx-auto text-slate-400" size={35} />
          <p className="mt-4 font-medium text-slate-900">No groups found</p>
          <p className="mt-1 text-sm text-slate-500">
            Try searching for a different group.
          </p>
        </div>
      )}

      {/* Create group modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">
                Create a group
              </h3>

              <button
                onClick={() => setShowCreateModal(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Group name
                </label>
                <input
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="e.g. Goa Trip"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Description (optional)
                </label>
                <textarea
                  value={groupDescription}
                  onChange={(e) => setGroupDescription(e.target.value)}
                  placeholder="What is this group for?"
                  rows={3}
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={createGroup}
                disabled={!groupName.trim()}
                className="flex-1 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Groups
