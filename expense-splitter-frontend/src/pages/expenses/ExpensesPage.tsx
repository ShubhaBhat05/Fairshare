import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ExpenseCategory } from '../../types';
import { formatMoney } from '../../utils/money';
import {
  Receipt,
  Search,
  PlusCircle,
  Calendar,
  Trash2,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { AddExpenseModal } from '../../components/expenses/AddExpenseModal';

const CATEGORIES: (ExpenseCategory | 'ALL')[] = [
  'ALL',
  'Food',
  'Accommodation',
  'Transport',
  'Shopping',
  'Entertainment',
  'Groceries',
  'Utilities',
  'Travel',
  'Other',
];

export const ExpensesPage: React.FC = () => {
  const { expenses, groups, deleteExpense } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('ALL');
  const [selectedCat, setSelectedCat] = useState<ExpenseCategory | 'ALL'>('ALL');
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);

  const filteredExpenses = expenses.filter((e) => {
    const matchesSearch = e.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGroup = selectedGroup === 'ALL' || e.groupId === selectedGroup;
    const matchesCat = selectedCat === 'ALL' || e.category === selectedCat;
    return matchesSearch && matchesGroup && matchesCat;
  });

  const totalFilteredAmount = filteredExpenses.reduce((sum, e) => sum + e.totalAmount, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            Expenses History
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
            Audit, search, and manage all group expenses and receipts
          </p>
        </div>

        <button
          onClick={() => setIsAddExpenseOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-black shadow-md shadow-blue-500/25 transition-all hover:scale-105 self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          Add Expense
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-5 rounded-3xl border-2 border-slate-200 shadow-md space-y-3.5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search expenses by title..."
              className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-900 font-semibold focus:outline-hidden focus:border-blue-600"
            />
          </div>

          <div className="w-full sm:w-64">
            <select
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-800 focus:outline-hidden focus:border-blue-600"
            >
              <option value="ALL">All Groups</option>
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                selectedCat === cat
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat === 'ALL' ? 'All Categories' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Expenses Table */}
      <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-md overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b-2 border-slate-200 flex items-center justify-between text-xs sm:text-sm font-bold text-slate-700">
          <span>
            Showing <strong>{filteredExpenses.length}</strong> expenses
          </span>
          <span>
            Total Volume: <strong className="text-slate-950 font-mono font-black text-base">₹{totalFilteredAmount.toFixed(2)}</strong>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b-2 border-slate-200 text-slate-800 font-black uppercase tracking-wider bg-slate-100">
                <th className="py-3 px-5">Expense Details</th>
                <th className="py-3 px-4">Group</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Paid By</th>
                <th className="py-3 px-4">Split Method</th>
                <th className="py-3 px-4 text-right">Total Amount</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold text-slate-800">
              {filteredExpenses.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 text-xs">
                    No matching expenses found.
                  </td>
                </tr>
              ) : (
                filteredExpenses.map((exp) => {
                  const grp = groups.find((g) => g.id === exp.groupId);
                  const payerPart = grp?.participants.find((p) => p.id === exp.payers[0]?.participantId);

                  return (
                    <tr key={exp.id} className="hover:bg-blue-50/40 transition-colors">
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          {exp.receiptUrl ? (
                            <img
                              src={exp.receiptUrl}
                              alt="Receipt"
                              className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-200 shrink-0"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                              <Receipt className="w-5 h-5" />
                            </div>
                          )}
                          <div>
                            <div className="font-black text-slate-950 text-sm">{exp.title}</div>
                            <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5 font-bold">
                              <Calendar className="w-3 h-3" />
                              {exp.date}
                              {exp.notes && ` • ${exp.notes}`}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 font-bold text-slate-900">
                        {grp?.name || 'Group'}
                      </td>

                      <td className="py-4 px-4">
                        <Badge variant="blue" size="sm">
                          {exp.category}
                        </Badge>
                      </td>

                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <img
                            src={payerPart?.avatar}
                            alt={payerPart?.name}
                            className="w-6 h-6 rounded-md object-cover ring-1 ring-slate-200"
                          />
                          <span className="font-bold text-slate-900">{payerPart?.name || 'Payer'}</span>
                        </div>
                      </td>

                      <td className="py-4 px-4 text-slate-600 font-semibold">
                        {exp.splitMethod === 'EQUAL'
                          ? `Equal (${exp.splits.length} people)`
                          : exp.splitMethod === 'EXACT'
                          ? 'Custom exact amounts'
                          : 'Percentage split'}
                      </td>

                      <td className="py-4 px-4 text-right font-black font-mono text-slate-950 text-sm">
                        {formatMoney(exp.totalAmount, grp?.currency)}
                      </td>

                      <td className="py-4 px-4 text-right">
                        <button
                          onClick={() => deleteExpense(exp.id)}
                          className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete Expense"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AddExpenseModal
        isOpen={isAddExpenseOpen}
        onClose={() => setIsAddExpenseOpen(false)}
      />
    </div>
  );
};
