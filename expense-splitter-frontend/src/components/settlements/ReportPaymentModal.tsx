import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import { CreditCard, Send, Hash, FileText } from 'lucide-react';

interface ReportPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  groupId: string;
  payerId: string;
  payerName: string;
  receiverId: string;
  receiverName: string;
  suggestedAmount: number;
  currency?: string;
}

export const ReportPaymentModal: React.FC<ReportPaymentModalProps> = ({
  isOpen,
  onClose,
  groupId,
  payerId,
  payerName,
  receiverId,
  receiverName,
  suggestedAmount,
  currency = '₹',
}) => {
  const { reportPayment } = useApp();
  const [amount, setAmount] = useState(suggestedAmount.toString());
  const [method, setMethod] = useState('UPI (Google Pay / PhonePe / Paytm)');
  const [refId, setRefId] = useState(`UPI-${Math.floor(1000000000 + Math.random() * 9000000000)}`);
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const paid = parseFloat(amount) || 0;
    if (paid <= 0) return;

    reportPayment({
      groupId,
      payerId,
      receiverId,
      suggestedAmount,
      paidAmount: paid,
      paymentMethod: method,
      referenceId: refId.trim() || undefined,
      proofNote: note.trim() || undefined,
    });

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Report External Payment"
      subtitle={`Record your payment to ${receiverName}`}
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-indigo-50/60 border border-indigo-100 rounded-xl p-3.5 flex items-center justify-between text-xs">
          <div>
            <span className="text-slate-500">Payer:</span>{' '}
            <strong className="text-slate-900">{payerName}</strong>
          </div>
          <span className="text-slate-300">→</span>
          <div>
            <span className="text-slate-500">Receiver:</span>{' '}
            <strong className="text-indigo-700">{receiverName}</strong>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Amount Paid ({currency}) *
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
              {currency}
            </span>
            <input
              type="number"
              step="0.01"
              min="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3.5 py-2.5 text-sm font-bold text-slate-900 focus:outline-hidden focus:border-indigo-600"
            />
          </div>
          {parseFloat(amount) < suggestedAmount && (
            <p className="text-[11px] text-amber-600 mt-1">
              Partial payment: will leave {currency}{(suggestedAmount - parseFloat(amount)).toFixed(2)} remaining.
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5 text-slate-400" />
            Payment Channel
          </label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-hidden focus:border-indigo-600"
          >
            <option value="UPI (Google Pay / PhonePe / Paytm)">UPI (Google Pay / PhonePe / Paytm)</option>
            <option value="Direct IMPS / NEFT Bank Transfer">Direct IMPS / NEFT Bank Transfer</option>
            <option value="Cash in Hand">Cash in Hand</option>
            <option value="Credit/Debit Card Settlement">Credit/Debit Card Settlement</option>
            <option value="Other External Method">Other External Method</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <Hash className="w-3.5 h-3.5 text-slate-400" />
            Transaction Reference / UTR
          </label>
          <input
            type="text"
            value={refId}
            onChange={(e) => setRefId(e.target.value)}
            placeholder="e.g. UPI-1234567890"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-mono font-medium text-slate-900 focus:outline-hidden focus:border-indigo-600"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-slate-400" />
            Optional Note to Receiver
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Sent via GPay to your phone number"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-900 focus:outline-hidden focus:border-indigo-600"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            Submit Payment Report
          </button>
        </div>
      </form>
    </Modal>
  );
};
