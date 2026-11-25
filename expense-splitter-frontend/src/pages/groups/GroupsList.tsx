import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { GroupCategory } from '../../types';
import { formatMoney } from '../../utils/money';
import {
  Users,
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
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Expense Circles & Groups
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">
            Manage shared expense circles, roommates, vacations, and social outings
          </p>
        </div>

        <button
          onClick={() => setIsCreateOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-black shadow-lg shadow-blue-600/30 transition-all hover:scale-105 self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          Create New Group
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search groups by name or purpose..."
            className="w-full bg-[#131B2E] border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white font-semibold focus:outline-hidden focus:border-blue-500 shadow-sm"
          />
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                selectedCat === cat
                  ? 'bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-600/25 scale-105'
                  : 'bg-[#131B2E] border-slate-700 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {cat === 'ALL' ? 'All Groups' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Groups Grid with Bulletproof Relatable Photos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGroups.map((grp) => {
          const grpExpenses = expenses.filter((e) => e.groupId === grp.id);
          const totalSpent = grpExpenses.reduce((sum, e) => sum + e.totalAmount, 0);

          const balances = getGroupBalances(grp.id);
          const myParticipant = grp.participants.find(
            (p) => p.userId === currentUser.id || p.name.toLowerCase() === currentUser.name.toLowerCase()
          );
          const myBal = balances.find((b) => b.participantId === myParticipant?.id);

          const fallbackType = grp.id.includes('goa') ? 'beach' : grp.id.includes('roommates') ? 'roommates' : 'dinner';

          return (
            <Link
              key={grp.id}
              to={`/groups/${grp.id}`}
              className="group bg-[#131B2E] rounded-3xl border border-slate-700 shadow-xl hover:border-blue-500 transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Relatable Cover Photo */}
                <div className="h-44 overflow-hidden relative bg-slate-900">
                  <RelatableImage
                    src={grp.coverImage}
                    alt={grp.name}
                    type={fallbackType}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131B2E] via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <Badge variant="blue" size="sm" className="bg-black/60 text-white border-white/20 font-black shadow-xs backdrop-blur-xs">
                      {grp.category}
                    </Badge>
                  </div>
                  {grp.isArchived && (
                    <span className="absolute top-3 right-3 text-[10px] uppercase font-black px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 shadow-xs">
                      Archived
                    </span>
                  )}
                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="font-black text-lg text-white drop-shadow-md">
                      {grp.name}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <p className="text-xs text-slate-300 line-clamp-2 font-medium leading-relaxed">
                    {grp.description || 'Shared expense circle'}
                  </p>

                  {/* Financial Stats */}
                  <div className="mt-4 pt-3.5 border-t border-slate-700/80 grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-[#0E1525] p-3 rounded-xl border border-slate-800">
                      <span className="text-slate-400 font-bold text-[11px] block uppercase">Total Spent</span>
                      <strong className="text-white font-black text-base font-mono">
                        {formatMoney(totalSpent, grp.currency)}
                      </strong>
                    </div>

                    <div className="bg-[#0E1525] p-3 rounded-xl border border-slate-800">
                      <span className="text-slate-400 font-bold text-[11px] block uppercase">Your Status</span>
                      {myBal ? (
                        <strong
                          className={`font-black text-base font-mono ${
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
                        <span className="text-slate-500 font-bold">Not in group</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-5 py-3.5 bg-[#0E1525] border-t border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2 overflow-hidden">
                    {grp.participants.slice(0, 4).map((p) => (
                      <RelatableImage
                        key={p.id}
                        src={p.avatar}
                        alt={p.name}
                        type="avatar"
                        className="w-7 h-7 rounded-full border-2 border-slate-800 object-cover"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-slate-300 ml-1">
                    {grp.participants.length} members
                  </span>
                </div>

                <span className="text-blue-400 font-black text-xs flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  View Ledger <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <CreateGroupModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />
    </div>
  );
};
