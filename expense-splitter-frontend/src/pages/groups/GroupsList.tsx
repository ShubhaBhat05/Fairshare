
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { GroupCategory } from '../../types';
import { formatMoney } from '../../utils/money';
import {
  PlusCircle,
  Search,
  ArrowRight,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { CreateGroupModal } from '../../components/groups/CreateGroupModal';
import { RelatableImage } from '../../components/common/RelatableImage';

const CATEGORIES: (GroupCategory | 'ALL')[] = [
  'ALL',
  'Trip',
  'Roommates',
  'Dinner & Parties',
  'Project',
  'Family',
  'Event',
];

export const GroupsList: React.FC = () => {
  const { groups, expenses, currentUser, getGroupBalances } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState<GroupCategory | 'ALL'>('ALL');
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const filteredGroups = groups.filter((g) => {
    const matchesSearch =
      g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCat = selectedCat === 'ALL' || g.category === selectedCat;

    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-7 animate-in fade-in duration-300">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Expense Circles & Groups
          </h1>

          <p className="text-sm text-slate-600 mt-2 font-medium">
            Manage shared expenses, roommates, vacations and social outings
          </p>
        </div>

        <button
          onClick={() => setIsCreateOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md shadow-blue-600/20 transition-all hover:-translate-y-0.5 self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          Create New Group
        </button>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">

        {/* Search */}
        <div className="relative w-full">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search groups by name or purpose..."
            className="w-full bg-white border border-slate-300 rounded-xl pl-12 pr-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm transition-all"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all border ${
                selectedCat === cat
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                  : 'bg-white border-slate-300 text-slate-700 hover:border-blue-400 hover:text-blue-600'
              }`}
            >
              {cat === 'ALL' ? 'All Groups' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Groups Grid */}
      {filteredGroups.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredGroups.map((grp) => {
            const grpExpenses = expenses.filter((e) => e.groupId === grp.id);

            const totalSpent = grpExpenses.reduce(
              (sum, e) => sum + e.totalAmount,
              0
            );

            const balances = getGroupBalances(grp.id);

            const myParticipant = grp.participants.find(
              (p) =>
                p.userId === currentUser.id ||
                p.name.toLowerCase() === currentUser.name.toLowerCase()
            );

            const myBal = balances.find(
              (b) => b.participantId === myParticipant?.id
            );

            const fallbackType = grp.id.includes('goa')
              ? 'beach'
              : grp.id.includes('roommates')
              ? 'roommates'
              : 'dinner';

            return (
              <Link
                key={grp.id}
                to={`/groups/${grp.id}`}
                className="group bg-[#182338] rounded-2xl border border-slate-300/10 shadow-lg hover:border-blue-400/50 hover:shadow-xl transition-all overflow-hidden flex flex-col"
              >
                {/* Cover */}
                <div
  className={`h-48 overflow-hidden relative bg-gradient-to-br ${
    grp.bannerColor || 'from-blue-600 to-indigo-700'
  }`}
>
                  {grp.coverImage && (
  <RelatableImage
    src={grp.coverImage}
    alt={grp.name}
    type={fallbackType}
    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
  />
)}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#182338] via-black/10 to-black/20" />

                  {/* Category */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/75 text-white border border-white/20 backdrop-blur-sm">
                      {grp.category}
                    </span>
                  </div>

                  {/* Archived */}
                  {grp.isArchived && (
                    <span className="absolute top-4 right-4 text-xs uppercase font-bold px-2.5 py-1 rounded-lg bg-amber-400 text-slate-900">
                      Archived
                    </span>
                  )}

                  {/* Group Name */}
                  <div className="absolute bottom-4 left-5 right-5">
                    <h3 className="font-extrabold text-xl text-white drop-shadow-lg">
                      {grp.name}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1">
                  <p className="text-sm text-slate-300 line-clamp-2 font-medium leading-relaxed min-h-[40px]">
                    {grp.description || 'Shared expense circle'}
                  </p>

                  {/* Financial Stats */}
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="bg-[#10192B] p-4 rounded-xl border border-slate-700/70">
                      <span className="text-slate-400 font-semibold text-xs block uppercase tracking-wide mb-2">
                        Total Spent
                      </span>

                      <strong className="text-white font-bold text-base font-mono break-words">
                        {formatMoney(totalSpent, grp.currency)}
                      </strong>
                    </div>

                    <div className="bg-[#10192B] p-4 rounded-xl border border-slate-700/70">
                      <span className="text-slate-400 font-semibold text-xs block uppercase tracking-wide mb-2">
                        Your Status
                      </span>

                      {myBal ? (
                        <strong
                          className={`font-bold text-sm font-mono break-words ${
                            myBal.netBalance > 0.01
                              ? 'text-emerald-400'
                              : myBal.netBalance < -0.01
                              ? 'text-rose-400'
                              : 'text-slate-300'
                          }`}
                        >
                          {myBal.netBalance > 0.01
                            ? `+${formatMoney(myBal.netBalance, grp.currency)}`
                            : myBal.netBalance < -0.01
                            ? `-${formatMoney(Math.abs(myBal.netBalance), grp.currency)}`
                            : 'Settled'}
                        </strong>
                      ) : (
                        <span className="text-slate-400 font-semibold text-sm">
                          Not in group
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="px-5 py-4 bg-[#10192B] border-t border-slate-700/70 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="flex -space-x-2 shrink-0">
                      {grp.participants.slice(0, 4).map((p) => (
                        <RelatableImage
                          key={p.id}
                          src={p.avatar}
                          alt={p.name}
                          type="avatar"
                          className="w-8 h-8 rounded-full border-2 border-[#10192B] object-cover"
                        />
                      ))}
                    </div>

                    <span className="text-sm font-semibold text-slate-300 whitespace-nowrap">
                      {grp.participants.length} members
                    </span>
                  </div>

                  <span className="text-blue-400 font-bold text-sm flex items-center gap-1 whitespace-nowrap group-hover:text-blue-300 group-hover:translate-x-1 transition-all">
                    View Ledger
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center shadow-sm">
          <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-4">
            <Search className="w-6 h-6 text-blue-500" />
          </div>

          <h3 className="text-lg font-bold text-slate-800">
            No groups found
          </h3>

          <p className="text-sm text-slate-500 mt-2">
            Try changing your search or category filter.
          </p>

          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCat('ALL');
            }}
            className="mt-5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Create Group Modal */}
      <CreateGroupModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
    </div>
  );
};
