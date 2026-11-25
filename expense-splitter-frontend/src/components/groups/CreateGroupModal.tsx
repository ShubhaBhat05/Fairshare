
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import { GroupCategory } from '../../types';
import { Check } from 'lucide-react';

interface CreateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES: GroupCategory[] = [
  'Trip',
  'Roommates',
  'Dinner & Parties',
  'Project',
  'Family',
  'Event',
  'Other',
];

const BANNER_GRADIENTS = [
  { label: 'Deep Indigo', val: 'from-blue-600 to-indigo-700' },
  { label: 'Emerald Breeze', val: 'from-emerald-600 to-teal-700' },
  { label: 'Sunset Amber', val: 'from-amber-500 to-rose-600' },
  { label: 'Royal Violet', val: 'from-purple-600 to-indigo-800' },
  { label: 'Midnight Slate', val: 'from-slate-800 to-slate-950' },
];

export const CreateGroupModal: React.FC<CreateGroupModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { createGroup, users, currentUser } = useApp();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<GroupCategory>('Trip');
  const [currency, setCurrency] = useState('₹');
  const [bannerColor, setBannerColor] = useState(BANNER_GRADIENTS[0].val);
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);

  const handleToggleUser = (uid: string) => {
    setSelectedUserIds((prev) =>
      prev.includes(uid) ? prev.filter((id) => id !== uid) : [...prev, uid]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    createGroup(
      {
        name: name.trim(),
        description: description.trim(),
        category,
        currency,
        bannerColor,
      },
      selectedUserIds
    );

    setName('');
    setDescription('');
    setSelectedUserIds([]);
    onClose();
  };

  const availableUsers = users.filter((u) => u.id !== currentUser.id);

  const labelClass =
    'block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2';

  const inputClass =
    'w-full bg-[#0F172A] border border-slate-600 rounded-xl px-4 py-3 text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Expense Group"
      subtitle="Organize shared bills for trips, apartments, or events"
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Group Name */}
        <div>
          <label className={labelClass}>Group Name *</label>

          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Manali Snow Trek 🏔️, Apt 501 Flatmates"
            className={inputClass}
          />
        </div>

        {/* Description */}
        <div>
          <label className={labelClass}>Description</label>

          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short overview of what this group shares"
            className={inputClass}
          />
        </div>

        {/* Category and Currency */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Category</label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as GroupCategory)}
              className={inputClass}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Currency</label>

            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className={inputClass}
            >
              <option value="₹">INR (₹)</option>
              <option value="$">USD ($)</option>
              <option value="€">EUR (€)</option>
              <option value="£">GBP (£)</option>
            </select>
          </div>
        </div>

        {/* Banner Theme */}
        <div>
          <label className={labelClass}>Card Banner Theme</label>

          <div className="grid grid-cols-5 gap-3">
            {BANNER_GRADIENTS.map((g) => {
              const isSelected = bannerColor === g.val;

              return (
                <button
                  type="button"
                  key={g.label}
                  title={g.label}
                  aria-label={g.label}
                  aria-pressed={isSelected}
                  onClick={() => setBannerColor(g.val)}
                  className={`h-12 rounded-xl bg-gradient-to-r ${g.val} relative transition-all ${
                    isSelected
                      ? 'ring-2 ring-blue-400 ring-offset-2 ring-offset-[#111827] scale-[1.03]'
                      : 'border border-white/10 hover:scale-[1.03]'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <Check className="w-5 h-5 text-white drop-shadow-md" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-400 mt-2">
            Choose a colour theme for your group banner.
          </p>
        </div>

        {/* Invite Members */}
        <div>
          <div className="flex items-center justify-between gap-3 mb-2">
            <label className={labelClass}>
              Invite Registered Members
            </label>

            <span className="text-xs font-semibold text-blue-400 whitespace-nowrap">
              {selectedUserIds.length} selected
            </span>
          </div>

          <div className="max-h-48 overflow-y-auto rounded-xl border border-slate-600 bg-[#0F172A] p-2 space-y-2">
            {availableUsers.length > 0 ? (
              availableUsers.map((u) => {
                const isSelected = selectedUserIds.includes(u.id);

                return (
                  <button
                    type="button"
                    key={u.id}
                    onClick={() => handleToggleUser(u.id)}
                    className={`w-full flex items-center justify-between gap-3 p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-blue-500/10 border-blue-500/50'
                        : 'bg-[#182338] border-slate-700 hover:border-slate-500 hover:bg-[#202D43]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={u.avatar}
                        alt={u.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-600 shrink-0"
                      />

                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white">
                          {u.name}
                        </div>

                        <div className="text-xs text-slate-400 truncate">
                          {u.email}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-blue-600 border-blue-500 text-white'
                          : 'border-slate-500 bg-slate-800'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                );
              })
            ) : (
              <p className="text-sm text-slate-400 text-center py-5">
                No other registered members available.
              </p>
            )}
          </div>

          <p className="text-xs text-slate-400 mt-2">
            Select the members you want to include in this group.
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-700">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={!name.trim()}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white text-sm font-bold shadow-md shadow-blue-600/20 transition-all"
          >
            Create Group
          </button>
        </div>
      </form>
    </Modal>
  );
};
