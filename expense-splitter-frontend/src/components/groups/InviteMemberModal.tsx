import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import { Search, UserPlus, Check } from 'lucide-react';

interface InviteMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  groupId: string;
  groupName: string;
}

export const InviteMemberModal: React.FC<InviteMemberModalProps> = ({
  isOpen,
  onClose,
  groupId,
  groupName,
}) => {
  const { users, groups, inviteUserToGroup } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const currentGroup = groups.find((g) => g.id === groupId);
  const existingUserIds = currentGroup?.participants.map((p) => p.userId).filter(Boolean) || [];

  const filteredUsers = users.filter(
    (u) =>
      !existingUserIds.includes(u.id) &&
      (u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleInvite = (userId: string) => {
    inviteUserToGroup(groupId, userId);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Invite Registered User"
      subtitle={`Add members to "${groupName}"`}
      maxWidth="md"
    >
      <div className="space-y-4">
        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-900 focus:outline-hidden focus:border-indigo-600"
          />
        </div>

        {/* User list */}
        <div className="max-h-60 overflow-y-auto space-y-2 divide-y divide-slate-100">
          {filteredUsers.length === 0 ? (
            <div className="text-center py-6 text-xs text-slate-400">
              {searchTerm ? 'No matching users found' : 'All available users already in this group!'}
            </div>
          ) : (
            filteredUsers.map((u) => (
              <div key={u.id} className="pt-2 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-lg object-cover" />
                  <div>
                    <h4 className="text-xs font-semibold text-slate-800">{u.name}</h4>
                    <p className="text-[10px] text-slate-400">{u.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleInvite(u.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white transition-colors text-xs font-semibold"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  Invite
                </button>
              </div>
            ))
          )}
        </div>

        <div className="pt-3 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-xl"
          >
            Done
          </button>
        </div>
      </div>
    </Modal>
  );
};
