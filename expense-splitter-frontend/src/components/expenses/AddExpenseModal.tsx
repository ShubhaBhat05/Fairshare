import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import { ExpenseCategory, SplitMethod } from '../../types';
import { roundToTwo, formatMoney } from '../../utils/money';
import {
  Utensils,
  Home,
  Car,
  ShoppingBag,
  Film,
  ShoppingCart,
  Zap,
  Plane,
  Receipt,
  AlertCircle,
  CheckCircle2,
  Calendar,
  FileText,
} from 'lucide-react';

interface AddExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultGroupId?: string;
}

const CATEGORIES: { label: ExpenseCategory; icon: any; color: string }[] = [
  { label: 'Food', icon: Utensils, color: 'text-amber-800 bg-amber-100 border-amber-300' },
  { label: 'Accommodation', icon: Home, color: 'text-blue-800 bg-blue-100 border-blue-300' },
  { label: 'Transport', icon: Car, color: 'text-emerald-800 bg-emerald-100 border-emerald-300' },
  { label: 'Shopping', icon: ShoppingBag, color: 'text-purple-800 bg-purple-100 border-purple-300' },
  { label: 'Entertainment', icon: Film, color: 'text-rose-800 bg-rose-100 border-rose-300' },
  { label: 'Groceries', icon: ShoppingCart, color: 'text-teal-800 bg-teal-100 border-teal-300' },
  { label: 'Utilities', icon: Zap, color: 'text-yellow-800 bg-yellow-100 border-yellow-300' },
  { label: 'Travel', icon: Plane, color: 'text-cyan-800 bg-cyan-100 border-cyan-300' },
  { label: 'Other', icon: Receipt, color: 'text-slate-800 bg-slate-100 border-slate-300' },
];

export const AddExpenseModal: React.FC<AddExpenseModalProps> = ({
  isOpen,
  onClose,
  defaultGroupId,
}) => {
  const { groups, addExpense } = useApp();

  const [selectedGroupId, setSelectedGroupId] = useState(defaultGroupId || groups[0]?.id || '');
  const [title, setTitle] = useState('');
  const [amountStr, setAmountStr] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('Food');
  const [splitMethod, setSplitMethod] = useState<SplitMethod>('EQUAL');
  const [selectedPayerId, setSelectedPayerId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [receiptName, setReceiptName] = useState('');

  // Participant IDs participating in the split
  const [selectedParticipants, setSelectedParticipants] = useState<string[]>([]);

  // For exact amounts split: participantId -> amount
  const [customAmounts, setCustomAmounts] = useState<Record<string, string>>({});

  // For percentage split: participantId -> percent
  const [customPercentages, setCustomPercentages] = useState<Record<string, string>>({});

  const currentGroup = groups.find((g) => g.id === selectedGroupId) || groups[0];

  // Set defaults when group changes or modal opens
  useEffect(() => {
    if (currentGroup) {
      setSelectedPayerId(currentGroup.participants[0]?.id || '');
      const allIds = currentGroup.participants.map((p) => p.id);
      setSelectedParticipants(allIds);

      // Default equal shares for exact
      const num = allIds.length;
      const amt = parseFloat(amountStr) || 0;
      const perPerson = num > 0 ? (amt / num).toFixed(2) : '0';
      const exactObj: Record<string, string> = {};
      const pctObj: Record<string, string> = {};
      allIds.forEach((id) => {
        exactObj[id] = perPerson;
        pctObj[id] = num > 0 ? (100 / num).toFixed(1) : '0';
      });
      setCustomAmounts(exactObj);
      setCustomPercentages(pctObj);
    }
  }, [selectedGroupId, isOpen, currentGroup]);

  const totalAmount = parseFloat(amountStr) || 0;

  // Calculate allocations based on split method
  const getSplitsSummary = () => {
    if (splitMethod === 'EQUAL') {
      const count = selectedParticipants.length;
      if (count === 0 || totalAmount <= 0) return { isValid: false, message: 'Select at least one participant.' };
      const share = roundToTwo(totalAmount / count);
      return {
        isValid: true,
        message: `Each selected participant pays ${formatMoney(share, currentGroup?.currency)}`,
      };
    }

    if (splitMethod === 'EXACT') {
      const sum = selectedParticipants.reduce((acc, pid) => acc + (parseFloat(customAmounts[pid]) || 0), 0);
      const roundedSum = roundToTwo(sum);
      const diff = roundToTwo(totalAmount - roundedSum);

      if (Math.abs(diff) < 0.01) {
        return { isValid: true, message: 'All custom shares equal total amount exactly!' };
      }
      if (diff > 0) {
        return {
          isValid: false,
          message: `${formatMoney(diff, currentGroup?.currency)} unallocated. Total must equal ${formatMoney(totalAmount, currentGroup?.currency)}.`,
        };
      }
      return {
        isValid: false,
        message: `Exceeds total by ${formatMoney(Math.abs(diff), currentGroup?.currency)}. Must equal ${formatMoney(totalAmount, currentGroup?.currency)}.`,
      };
    }

    if (splitMethod === 'PERCENTAGE') {
      const sumPct = selectedParticipants.reduce((acc, pid) => acc + (parseFloat(customPercentages[pid]) || 0), 0);
      const roundedPct = roundToTwo(sumPct);
      const diffPct = roundToTwo(100 - roundedPct);

      if (Math.abs(diffPct) < 0.1) {
        return { isValid: true, message: 'Percentages total 100%!' };
      }
      return {
        isValid: false,
        message: `Total percentage is ${roundedPct}%. Must equal 100% (diff: ${diffPct}%).`,
      };
    }

    return { isValid: false, message: '' };
  };

  const validation = getSplitsSummary();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || totalAmount <= 0 || !validation.isValid || !currentGroup) return;

    let finalSplits: { participantId: string; shareAmount: number; percentage?: number }[] = [];

    if (splitMethod === 'EQUAL') {
      const count = selectedParticipants.length;
      const baseShare = roundToTwo(totalAmount / count);
      let remainder = roundToTwo(totalAmount - baseShare * count);

      finalSplits = selectedParticipants.map((pid, idx) => {
        let allocated = baseShare;
        if (idx === 0) allocated = roundToTwo(allocated + remainder);
        return {
          participantId: pid,
          shareAmount: allocated,
        };
      });
    } else if (splitMethod === 'EXACT') {
      finalSplits = selectedParticipants.map((pid) => ({
        participantId: pid,
        shareAmount: roundToTwo(parseFloat(customAmounts[pid]) || 0),
      }));
    } else if (splitMethod === 'PERCENTAGE') {
      finalSplits = selectedParticipants.map((pid) => {
        const pct = parseFloat(customPercentages[pid]) || 0;
        const share = roundToTwo((totalAmount * pct) / 100);
        return {
          participantId: pid,
          shareAmount: share,
          percentage: pct,
        };
      });
    }

    addExpense({
      groupId: currentGroup.id,
      title: title.trim(),
      totalAmount,
      category,
      splitMethod,
      payers: [{ participantId: selectedPayerId, amount: totalAmount }],
      splits: finalSplits,
      date,
      notes: notes.trim() || undefined,
      receiptUrl: receiptName ? 'https://images.unsplash.com/photo-1554415707-9e4966a604f7?w=500' : undefined,
    });

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Expense"
      subtitle="Record and intelligently split group spending"
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Group Selector */}
        <div>
          <label className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-1.5">
            Select Group
          </label>
          <select
            value={selectedGroupId}
            onChange={(e) => setSelectedGroupId(e.target.value)}
            className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-black text-slate-900 focus:outline-hidden focus:border-blue-600"
          >
            {groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name} ({g.participants.length} members)
              </option>
            ))}
          </select>
        </div>

        {/* Title and Amount */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-1.5">
              Expense Description *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Candolim Villa, Dinner Shack"
              className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-900 focus:outline-hidden focus:border-blue-600 placeholder:text-slate-400"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-1.5">
              Total Amount ({currentGroup?.currency || '₹'}) *
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 font-black text-sm">
                {currentGroup?.currency || '₹'}
              </span>
              <input
                type="number"
                step="0.01"
                min="0.01"
                required
                value={amountStr}
                onChange={(e) => setAmountStr(e.target.value)}
                placeholder="0.00"
                className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm font-black font-mono text-slate-950 focus:outline-hidden focus:border-blue-600"
              />
            </div>
          </div>
        </div>

        {/* Category Picker */}
        <div>
          <label className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-2">
            Category
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = category === cat.label;
              return (
                <button
                  type="button"
                  key={cat.label}
                  onClick={() => setCategory(cat.label)}
                  className={`flex flex-col items-center justify-center p-2.5 rounded-xl border-2 text-center transition-all ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50 text-blue-900 font-black shadow-sm scale-102'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700 font-bold'
                  }`}
                >
                  <Icon className="w-4 h-4 mb-1" />
                  <span className="text-[11px] truncate w-full">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Payer Selection */}
        <div>
          <label className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-1.5">
            Paid Upfront By
          </label>
          <select
            value={selectedPayerId}
            onChange={(e) => setSelectedPayerId(e.target.value)}
            className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-black text-slate-900 focus:outline-hidden focus:border-blue-600"
          >
            {currentGroup?.participants.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} {p.isGuest ? '(Guest)' : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Split Method Tabs (Module 6) */}
        <div className="border-2 border-slate-200 rounded-2xl p-4 bg-slate-50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Split Method
            </span>
            <div className="flex bg-slate-200 p-1 rounded-xl text-xs font-black gap-1">
              {(['EQUAL', 'EXACT', 'PERCENTAGE'] as SplitMethod[]).map((method) => (
                <button
                  type="button"
                  key={method}
                  onClick={() => setSplitMethod(method)}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    splitMethod === method
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {method === 'EQUAL' ? 'Equal' : method === 'EXACT' ? 'Custom' : 'Percentage'}
                </button>
              ))}
            </div>
          </div>

          {/* Participant Split List */}
          <div className="space-y-2 mt-2">
            {currentGroup?.participants.map((p) => {
              const isChecked = selectedParticipants.includes(p.id);
              return (
                <div
                  key={p.id}
                  className={`flex items-center justify-between p-3 rounded-xl border-2 transition-all ${
                    isChecked
                      ? 'bg-white border-blue-300 shadow-2xs'
                      : 'bg-slate-100 border-transparent opacity-60'
                  }`}
                >
                  <label className="flex items-center gap-3 cursor-pointer flex-1">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedParticipants([...selectedParticipants, p.id]);
                        } else {
                          setSelectedParticipants(selectedParticipants.filter((id) => id !== p.id));
                        }
                      }}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4"
                    />
                    <img src={p.avatar} alt={p.name} className="w-7 h-7 rounded-lg object-cover ring-1 ring-slate-200" />
                    <span className="text-xs font-black text-slate-900">
                      {p.name} {p.isGuest && <span className="text-[10px] text-amber-700 font-bold ml-1 px-1.5 py-0.2 bg-amber-100 rounded">(Guest)</span>}
                    </span>
                  </label>

                  {/* Split Method Specific Controls */}
                  {isChecked && (
                    <div className="shrink-0 flex items-center gap-2">
                      {splitMethod === 'EQUAL' && (
                        <span className="text-xs font-black text-blue-600 font-mono">
                          {selectedParticipants.length > 0 && totalAmount > 0
                            ? formatMoney(roundToTwo(totalAmount / selectedParticipants.length), currentGroup.currency)
                            : `${currentGroup.currency}0.00`}
                        </span>
                      )}

                      {splitMethod === 'EXACT' && (
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-black text-slate-400">{currentGroup.currency}</span>
                          <input
                            type="number"
                            step="0.01"
                            value={customAmounts[p.id] || ''}
                            onChange={(e) =>
                              setCustomAmounts({ ...customAmounts, [p.id]: e.target.value })
                            }
                            placeholder="0.00"
                            className="w-24 bg-white border-2 border-slate-200 rounded-lg px-2.5 py-1 text-xs font-black text-right text-slate-900 focus:outline-hidden focus:border-blue-600 font-mono"
                          />
                        </div>
                      )}

                      {splitMethod === 'PERCENTAGE' && (
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            step="0.1"
                            value={customPercentages[p.id] || ''}
                            onChange={(e) =>
                              setCustomPercentages({ ...customPercentages, [p.id]: e.target.value })
                            }
                            placeholder="0"
                            className="w-20 bg-white border-2 border-slate-200 rounded-lg px-2 py-1 text-xs font-black text-right text-slate-900 focus:outline-hidden focus:border-blue-600 font-mono"
                          />
                          <span className="text-xs font-black text-slate-500">%</span>
                          <span className="text-xs font-black text-blue-700 w-20 text-right font-mono">
                            {formatMoney(
                              roundToTwo((totalAmount * (parseFloat(customPercentages[p.id]) || 0)) / 100),
                              currentGroup.currency
                            )}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Validation Feedback Bar */}
          <div
            className={`mt-3.5 flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold border-2 ${
              validation.isValid
                ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                : 'bg-amber-100 text-amber-900 border-amber-300'
            }`}
          >
            {validation.isValid ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-700" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0 text-amber-700" />
            )}
            <span>{validation.message}</span>
          </div>
        </div>

        {/* Date and Receipt Attachment */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              Expense Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-900 focus:outline-hidden focus:border-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-slate-400" />
              Receipt Image Proof
            </label>
            <input
              type="file"
              onChange={(e) => setReceiptName(e.target.files?.[0]?.name || '')}
              className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-600 file:mr-2 file:py-1 file:px-2.5 file:rounded-md file:border-0 file:text-xs file:font-black file:bg-blue-100 file:text-blue-800 hover:file:bg-blue-200"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t-2 border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!validation.isValid || totalAmount <= 0 || !title.trim()}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-black shadow-md shadow-blue-500/25 transition-all hover:scale-105"
          >
            Save & Recalculate Group
          </button>
        </div>
      </form>
    </Modal>
  );
};
