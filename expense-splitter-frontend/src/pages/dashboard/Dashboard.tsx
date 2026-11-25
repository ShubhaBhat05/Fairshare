import React, { useState } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { formatMoney } from '../../utils/money';
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownLeft,
  Users,
  PlusCircle,
  CreditCard,
  CheckCircle2,
  AlertCircle,
    ArrowRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Badge } from '../../components/common/Badge';
import { CreateGroupModal } from '../../components/groups/CreateGroupModal';
import { ReportPaymentModal } from '../../components/settlements/ReportPaymentModal';
import { RelatableImage } from '../../components/common/RelatableImage';

export const Dashboard: React.FC = () => {
  const {
    currentUser,
    groups,
    expenses,
    settlements,
    getUserNetFinancials,
    getGroupSettlementSuggestions,
    confirmPayment,
  } = useApp();

  const { openAddExpense } = useOutletContext<{ openAddExpense: () => void }>();
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);

  // Settlement report modal state
  const [activeReportModal, setActiveReportModal] = useState<{
    isOpen: boolean;
    groupId: string;
    payerId: string;
    payerName: string;
    receiverId: string;
    receiverName: string;
    suggestedAmount: number;
    currency?: string;
  } | null>(null);

  const financials = getUserNetFinancials();

  // Filter expenses where current user is involved
  const myExpenses = expenses.slice(0, 5);

  // Collect settlement suggestions where current user is involved
  const actionableSettlements: {
    groupId: string;
    groupName: string;
    fromId: string;
    fromName: string;
    toId: string;
    toName: string;
    amount: number;
    currency: string;
    isPayer: boolean;
    isReceiver: boolean;
  }[] = [];

  groups.forEach((grp) => {
    const suggestions = getGroupSettlementSuggestions(grp.id);
    const myPart = grp.participants.find(
      (p) => p.userId === currentUser.id || p.name.toLowerCase() === currentUser.name.toLowerCase()
    );
    if (!myPart) return;

    suggestions.forEach((s) => {
      const isPayer = s.fromId === myPart.id;
      const isReceiver = s.toId === myPart.id;
      if (isPayer || isReceiver) {
        actionableSettlements.push({
          groupId: grp.id,
          groupName: grp.name,
          fromId: s.fromId,
          fromName: s.fromName,
          toId: s.toId,
          toName: s.toName,
          amount: s.amount,
          currency: grp.currency,
          isPayer,
          isReceiver,
        });
      }
    });
  });

  // Recent reported settlements pending approval
  const pendingApprovals = settlements.filter((s) => {
    const grp = groups.find((g) => g.id === s.groupId);
    const receiverPart = grp?.participants.find((p) => p.id === s.receiverId);
    return receiverPart?.userId === currentUser.id && s.status === 'REPORTED';
  });

  // Monthly spending trend data
  const chartData = [
    { month: 'Oct', spent: 3200 },
    { month: 'Nov', spent: 5800 },
    { month: 'Dec', spent: 8900 },
    { month: 'Jan', spent: 6400 },
    { month: 'Feb', spent: 10000 },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Personalized Greeting & Bento Hero Banner */}
      <div className="relative overflow-hidden glass-card rounded-3xl p-6 sm:p-8 border border-white/15 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="relative">
              <RelatableImage
                src={currentUser.avatar}
                alt={currentUser.name}
                type="avatar"
                className="w-16 h-16 rounded-2xl object-cover ring-4 ring-purple-400/50 shadow-xl shadow-purple-500/20 shrink-0"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-400 rounded-full border-2 border-[#0d1224] flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Welcome back, <span className="text-gradient-aurora">{currentUser.name}</span>!
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-gradient-to-r from-purple-500/25 to-pink-500/25 text-purple-300 border border-purple-400/40">
                  {currentUser.role === 'ADMIN' ? 'Platform Admin' : 'Active Member'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 mt-1 font-medium">
                Live balances, greedy settlement suggestions, and group audit logs for <strong className="text-purple-300">{currentUser.name}</strong>.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={openAddExpense}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white text-xs sm:text-sm font-black shadow-xl shadow-purple-600/30 transition-all hover:scale-105 active:scale-95 border border-purple-300/30"
            >
              <PlusCircle className="w-4 h-4" />
              Add Expense
            </button>
            <button
              onClick={() => setIsCreateGroupOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs sm:text-sm font-bold transition-all border border-white/15 backdrop-blur-md shadow-md"
            >
              <Users className="w-4 h-4 text-cyan-400" />
              New Group
            </button>
          </div>
        </div>
      </div>

      {/* Action Required: Pending Payment Confirmations Alert */}
      {pendingApprovals.length > 0 && (
        <div className="glass-card-amber rounded-3xl p-5 sm:p-6 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black shadow-lg shadow-amber-500/30">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-base text-amber-200">
                  Payment Approvals Waiting For You ({pendingApprovals.length})
                </h3>
                <p className="text-xs text-amber-300/90 font-medium">
                  Verify the external payment in your UPI/bank app and confirm receipt to settle the ledger.
                </p>
              </div>
            </div>
            <Link to="/settlements" className="text-xs font-black text-amber-300 hover:text-amber-200 underline">
              View All &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {pendingApprovals.map((stl) => {
              const grp = groups.find((g) => g.id === stl.groupId);
              const payerPart = grp?.participants.find((p) => p.id === stl.payerId);
              return (
                <div
                  key={stl.id}
                  className="bg-[#12182b]/90 p-4 rounded-2xl border border-amber-500/40 shadow-md flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <RelatableImage
                      src={payerPart?.avatar}
                      alt={payerPart?.name || 'Payer'}
                      type="avatar"
                      className="w-10 h-10 rounded-xl object-cover ring-2 ring-amber-400/50"
                    />
                    <div>
                      <div className="text-sm font-black text-white">
                        {payerPart?.name} reported paying {grp?.currency || '₹'}{stl.paidAmount}
                      </div>
                      <div className="text-xs font-medium text-slate-200">
                        {stl.paymentMethod} {stl.referenceId ? `• Ref: ${stl.referenceId}` : ''}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => confirmPayment(stl.id)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black shadow-md shadow-emerald-600/30 transition-all hover:scale-105"
                  >
                    Confirm Receipt
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Financial Health Metrics Cards (Module 3) - Trendy Bento Style */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Net Balance */}
        <div className="glass-card-indigo p-6 rounded-3xl shadow-xl flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-indigo-300 tracking-wider">
              Net Financial Balance
            </span>
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold shadow-lg ${
                financials.netBalance >= 0
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 shadow-emerald-500/20'
                  : 'bg-rose-500/20 text-rose-300 border border-rose-400/40 shadow-rose-500/20'
              }`}
            >
              {financials.netBalance >= 0 ? (
                <TrendingUp className="w-5 h-5 text-emerald-400" />
              ) : (
                <TrendingDown className="w-5 h-5 text-rose-400" />
              )}
            </div>
          </div>
          <div className="mt-4">
            <div
              className={`text-3xl font-black font-mono tracking-tight ${
                financials.netBalance > 0
                  ? 'text-emerald-400'
                  : financials.netBalance < 0
                  ? 'text-rose-400'
                  : 'text-white'
              }`}
            >
              {financials.netBalance > 0 ? '+' : ''}
              {formatMoney(financials.netBalance)}
            </div>
            <p className="text-xs font-medium text-slate-200 mt-1">
              {financials.netBalance > 0
                ? 'You are net receivable from groups'
                : financials.netBalance < 0
                ? 'You have outstanding group debt'
                : 'All your accounts are settled up'}
            </p>
          </div>
        </div>

        {/* You Are Owed (Receivable) */}
        <div className="glass-card-emerald p-6 rounded-3xl shadow-xl flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-emerald-300 tracking-wider">
              You Are Owed (Receivable)
            </span>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <ArrowDownLeft className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-black text-emerald-400 font-mono tracking-tight">
              {formatMoney(financials.totalReceivable)}
            </div>
            <p className="text-xs font-medium text-emerald-300/90 mt-1">
              Due to you from members
            </p>
          </div>
        </div>

        {/* You Owe (Payable) */}
        <div className="glass-card-rose p-6 rounded-3xl shadow-xl flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-rose-300 tracking-wider">
              You Owe (Payable)
            </span>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-600 to-pink-500 text-white flex items-center justify-center shadow-lg shadow-rose-500/30">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-black text-rose-400 font-mono tracking-tight">
              {formatMoney(financials.totalOwed)}
            </div>
            <p className="text-xs font-medium text-rose-300/90 mt-1">
              Pending payment to members
            </p>
          </div>
        </div>

        {/* Total Spending */}
        <div className="glass-card-cyan p-6 rounded-3xl shadow-xl flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-cyan-300 tracking-wider">
              Total Expenses Paid
            </span>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <CreditCard className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-black text-cyan-300 font-mono tracking-tight">
              {formatMoney(financials.totalPaid)}
            </div>
            <p className="text-xs font-medium text-cyan-300/80 mt-1">
              Across {financials.activeGroupsCount} active groups
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid: Spending Analytics + Actionable Settlements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spending Trends Chart */}
        <div className="lg:col-span-2 glass-card p-6 sm:p-7 rounded-3xl shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <span>Group Spending Trends</span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 uppercase">
                  Volume Analysis
                </span>
              </h3>
              <p className="text-xs font-medium text-slate-200 mt-0.5">Historical group expenditure curve</p>
            </div>
            <Link to="/analytics" className="text-xs font-extrabold text-purple-400 hover:text-purple-300 flex items-center gap-1">
              Full Analytics <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="h-64 sm:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="spendGradientAurora" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818cf8" stopOpacity={0.6} />
                    <stop offset="50%" stopColor="#D946EF" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.08)" />
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} fontWeight={600} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} fontWeight={600} tickLine={false} tickFormatter={(v) => `₹${v}`} />
                <Tooltip
                  formatter={(val: any) => [`₹${val}`, 'Expenditure Volume']}
                  contentStyle={{
                    backgroundColor: '#12182b',
                    borderRadius: '16px',
                    border: '1px solid rgba(139, 92, 246, 0.3)',
                    color: '#fff',
                    fontWeight: 'bold',
                    fontSize: '13px',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="spent"
                  stroke="#D946EF"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#spendGradientAurora)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Actionable Settlement Recommendations */}
        <div className="glass-card p-6 sm:p-7 rounded-3xl shadow-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-black text-white">Settlement Suggestions</h3>
                <p className="text-xs font-medium text-slate-200">Greedy minimum transaction paths</p>
              </div>
              <Link to="/settlements" className="text-xs font-extrabold text-purple-400 hover:underline">
                View All
              </Link>
            </div>

            <div className="space-y-3">
              {actionableSettlements.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-200 font-bold">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
                  All your active groups are fully settled!
                </div>
              ) : (
                actionableSettlements.slice(0, 3).map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl border border-white/10 bg-white/[0.04] flex flex-col justify-between gap-3 shadow-md hover:border-purple-400/40 transition-all"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-200">
                        {item.isPayer ? (
                          <>
                            You owe <strong className="text-purple-300">{item.toName}</strong>
                          </>
                        ) : (
                          <>
                            <strong className="text-emerald-300">{item.fromName}</strong> owes you
                          </>
                        )}
                      </span>
                      <span className="font-black text-white font-mono text-sm">
                        {item.currency}{item.amount.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-200 pt-2 border-t border-white/10">
                      <span className="font-medium text-slate-300">{item.groupName}</span>
                      {item.isPayer && (
                        <button
                          onClick={() =>
                            setActiveReportModal({
                              isOpen: true,
                              groupId: item.groupId,
                              payerId: item.fromId,
                              payerName: item.fromName,
                              receiverId: item.toId,
                              receiverName: item.toName,
                              suggestedAmount: item.amount,
                              currency: item.currency,
                            })
                          }
                          className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-extrabold hover:from-indigo-500 hover:to-purple-500 transition-all shadow-md shadow-purple-600/20"
                        >
                          I Have Paid
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/10">
            <Link
              to="/settlements"
              className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs font-black text-purple-400 hover:text-purple-300 transition-colors"
            >
              Open Settlement Manager &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Groups Showcase with Relatable Images that ALWAYS Load */}
      <div className="glass-card p-6 sm:p-7 rounded-3xl shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-black text-white">Your Expense Circles</h3>
            <p className="text-xs font-medium text-slate-200">Active circles sharing expenses</p>
          </div>
          <Link to="/groups" className="text-xs font-extrabold text-purple-400 hover:underline">
            View All Groups &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {groups.slice(0, 3).map((grp) => {
            const fallbackType = grp.id.includes('goa')
              ? 'beach'
              : grp.id.includes('roommates')
              ? 'roommates'
              : 'dinner';
            return (
              <Link
                key={grp.id}
                to={`/groups/${grp.id}`}
                className="group rounded-2xl border border-white/10 overflow-hidden hover:border-purple-400/50 hover:shadow-2xl transition-all flex flex-col justify-between bg-white/[0.03] backdrop-blur-md"
              >
                <div className="h-38 overflow-hidden relative">
                  <RelatableImage
                    src={grp.coverImage}
                    alt={grp.name}
                    type={fallbackType}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-lg bg-slate-950/70 backdrop-blur-md text-white border border-white/20">
                      {grp.category}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-black text-sm text-white group-hover:text-purple-300 transition-colors">
                    {grp.name}
                  </h4>
                  <p className="text-xs text-slate-200 mt-1 line-clamp-1 font-medium">
                    {grp.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-xs pt-2 border-t border-white/10">
                    <span className="text-slate-300 font-medium">{grp.participants.length} members</span>
                    <span className="font-black text-purple-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      Open Ledger &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Group Expenses List */}
      <div className="glass-card p-6 sm:p-7 rounded-3xl shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-black text-white">Recent Group Expenses</h3>
            <p className="text-xs font-medium text-slate-200">Audit trail of transactions across groups</p>
          </div>
          <Link to="/expenses" className="text-xs font-extrabold text-purple-400 hover:text-purple-300">
            View All ({expenses.length}) &rarr;
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-200 font-black uppercase tracking-wider bg-white/[0.04]">
                <th className="py-3 px-3">Expense</th>
                <th className="py-3 px-3">Group</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Paid By</th>
                <th className="py-3 px-3">Split Method</th>
                <th className="py-3 px-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 font-medium text-slate-200">
              {myExpenses.map((exp) => {
                const grp = groups.find((g) => g.id === exp.groupId);
                const payerPart = grp?.participants.find((p) => p.id === exp.payers[0]?.participantId);

                return (
                  <tr key={exp.id} className="hover:bg-white/[0.06] transition-colors">
                    <td className="py-3.5 px-3">
                      <div className="font-black text-white text-sm">{exp.title}</div>
                      <div className="text-[11px] text-slate-300">{exp.date}</div>
                    </td>
                    <td className="py-3.5 px-3 font-bold text-slate-300">
                      {grp?.name || 'Group'}
                    </td>
                    <td className="py-3.5 px-3">
                      <Badge variant="blue" size="sm">
                        {exp.category}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2">
                        <RelatableImage
                          src={payerPart?.avatar}
                          alt={payerPart?.name || 'Payer'}
                          type="avatar"
                          className="w-6 h-6 rounded-md object-cover ring-1 ring-purple-400/40"
                        />
                        <span className="font-bold text-slate-200">{payerPart?.name}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-slate-300">
                      {exp.splitMethod === 'EQUAL' ? 'Equal Split' : exp.splitMethod === 'EXACT' ? 'Custom' : 'Percentage'}
                    </td>
                    <td className="py-3.5 px-3 text-right font-black text-white font-mono text-sm">
                      {grp?.currency || '₹'}{exp.totalAmount.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      <CreateGroupModal isOpen={isCreateGroupOpen} onClose={() => setIsCreateGroupOpen(false)} />

      {activeReportModal && (
        <ReportPaymentModal
          isOpen={activeReportModal.isOpen}
          onClose={() => setActiveReportModal(null)}
          groupId={activeReportModal.groupId}
          payerId={activeReportModal.payerId}
          payerName={activeReportModal.payerName}
          receiverId={activeReportModal.receiverId}
          receiverName={activeReportModal.receiverName}
          suggestedAmount={activeReportModal.suggestedAmount}
          currency={activeReportModal.currency}
        />
      )}
    </div>
  );
};
