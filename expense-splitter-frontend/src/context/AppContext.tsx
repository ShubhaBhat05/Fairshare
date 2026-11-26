import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  User,
  Group,
  Expense,
  SettlementPayment,
  NotificationItem,
  AIMessage,
  Participant,
  ParticipantBalance,
} from '../types';
import {
  initialUsers,
  initialGroups,
  initialExpenses,
  initialSettlements,
  initialNotifications,
} from '../data/mockData';
import { calculateGroupBalances, generateOptimizedSettlements, SuggestedTransfer } from '../utils/settlement';
import { processAssistantQuery } from '../utils/aiEngine';
import { roundToTwo } from '../utils/money';

interface AppContextType {
  currentUser: User;
  setCurrentUser: (user: User) => void;
  users: User[];
  groups: Group[];
  expenses: Expense[];
  settlements: SettlementPayment[];
  notifications: NotificationItem[];
  unreadNotifsCount: number;
  aiMessages: AIMessage[];
  isAiThinking: boolean;

  // Group actions
  createGroup: (groupData: Omit<Group, 'id' | 'createdAt' | 'createdBy' | 'participants' | 'isArchived'>, initialParticipants?: string[]) => Group;
  updateGroup: (groupId: string, data: Partial<Group>) => void;
  archiveGroup: (groupId: string) => void;
  addGuestToGroup: (groupId: string, guestData: { name: string; phone?: string; email?: string }) => Participant;
  inviteUserToGroup: (groupId: string, userId: string) => void;
 acceptGroupInvitation: (groupId: string) => void;
  declineGroupInvitation: (groupId: string) => void;  
  // Expense actions
  addExpense: (expenseData: Omit<Expense, 'id' | 'createdAt' | 'createdById'>) => Expense;
  deleteExpense: (expenseId: string) => void;

  // Settlement actions
  reportPayment: (data: {
    groupId: string;
    payerId: string;
    receiverId: string;
    suggestedAmount: number;
    paidAmount: number;
    paymentMethod: string;
    referenceId?: string;
    proofNote?: string;
  }) => SettlementPayment;
  confirmPayment: (settlementId: string) => void;
  disputePayment: (settlementId: string, reason: string) => void;

  // Notification actions
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;

  // AI assistant
  sendAiQuery: (query: string, activeGroupId?: string) => Promise<void>;
  clearAiChat: () => void;

  // Calculations
  getGroupBalances: (groupId: string) => ParticipantBalance[];
  getGroupSettlementSuggestions: (groupId: string) => SuggestedTransfer[];
  getUserNetFinancials: () => {
    totalPaid: number;
    totalOwed: number;
    totalReceivable: number;
    netBalance: number;
    activeGroupsCount: number;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users] = useState<User[]>(() => {
    const registeredUsers = JSON.parse(localStorage.getItem('fairshare_users') || '[]');
    const mappedRegisteredUsers = registeredUsers.map((u: any) => ({
      ...u,
      id: String(u.id),
      avatar: u.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      role: u.role || 'USER',
    })) as User[];

    // Combine demo users and registered users without duplicate email addresses.
    const combined = [...initialUsers];
    mappedRegisteredUsers.forEach((registeredUser) => {
      if (!combined.some((u) => u.email?.toLowerCase() === registeredUser.email?.toLowerCase())) {
        combined.push(registeredUser);
      }
    });
    return combined;
  });

  const [currentUser, setCurrentUser] = useState<User>(() => {
    const authSaved = localStorage.getItem('fairshare_logged_in_user');
    const legacySaved = localStorage.getItem('equisplit_user');

    try {
      if (authSaved) {
        const parsed = JSON.parse(authSaved);
        const matchedUser = initialUsers.find(
          (u) => u.email?.toLowerCase() === parsed.email?.toLowerCase()
        );
        return (matchedUser || {
          ...parsed,
          id: String(parsed.id),
          avatar: parsed.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
          role: parsed.role || 'USER',
        }) as User;
      }
      if (legacySaved) return JSON.parse(legacySaved);
    } catch (e) {
      // Fall back to the default demo user if saved data cannot be read.
    }
    return initialUsers[0];
  });

  const [groups, setGroups] = useState<Group[]>(() => {
    const saved = localStorage.getItem('equisplit_groups');
    return saved ? JSON.parse(saved) : initialGroups;
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('equisplit_expenses');
    return saved ? JSON.parse(saved) : initialExpenses;
  });

  const [settlements, setSettlements] = useState<SettlementPayment[]>(() => {
    const saved = localStorage.getItem('equisplit_settlements');
    return saved ? JSON.parse(saved) : initialSettlements;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('equisplit_notifs');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  const [aiMessages, setAiMessages] = useState<AIMessage[]>([
    {
      id: 'ai-welcome',
      sender: 'assistant',
      content: `Hello ${currentUser.name}! I am your AI Expense Assistant. Ask me anything about your shared expenses, category spending, who owes you money, or pending bill settlements.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [isAiThinking, setIsAiThinking] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('equisplit_user', JSON.stringify(currentUser));
    localStorage.setItem('fairshare_logged_in_user', JSON.stringify({
      id: currentUser.id,
      name: currentUser.name,
      email: currentUser.email,
      role: currentUser.role,
      avatar: currentUser.avatar,
    }));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('equisplit_groups', JSON.stringify(groups));
  }, [groups]);

  useEffect(() => {
    localStorage.setItem('equisplit_expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('equisplit_settlements', JSON.stringify(settlements));
  }, [settlements]);

  useEffect(() => {
    localStorage.setItem('equisplit_notifs', JSON.stringify(notifications));
  }, [notifications]);

  // Unread notifications for current user
  const unreadNotifsCount = notifications.filter(
    (n) => (n.userId === currentUser.id || !n.userId) && !n.isRead
  ).length;

  // Push new notification
  const pushNotification = (notif: Omit<NotificationItem, 'id' | 'timestamp' | 'isRead'>) => {
    const newNotif: NotificationItem = {
      ...notif,
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: 'Just now',
      isRead: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // Group actions
  const createGroup = (
    groupData: Omit<Group, 'id' | 'createdAt' | 'createdBy' | 'participants' | 'isArchived'>,
    initialParticipantUserIds: string[] = []
  ): Group => {
    const selfParticipant: Participant = {
      id: `p-${currentUser.name.toLowerCase().replace(/\s+/g, '')}-${Date.now().toString().slice(-4)}`,
      userId: currentUser.id,
      name: currentUser.name,
      email: currentUser.email,
      avatar: currentUser.avatar,
      isGuest: false,
      role: 'admin',
      status: 'active',
      joinedAt: new Date().toISOString(),
    };

    const otherParticipants: Participant[] = initialParticipantUserIds
      .filter((uid) => uid !== currentUser.id)
      .map((uid) => {
        const u = users.find((usr) => usr.id === uid);
        return {
          id: `p-${u ? u.name.toLowerCase() : 'user'}-${Date.now().toString().slice(-4)}`,
          userId: uid,
          name: u ? u.name : 'Member',
          email: u?.email,
          avatar: u?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
          isGuest: false,
          role: 'member',
          status: 'active',
          joinedAt: new Date().toISOString(),
        };
      });

    const newGroup: Group = {
      ...groupData,
      id: `grp-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      createdBy: currentUser.id,
      isArchived: false,
      participants: [selfParticipant, ...otherParticipants],
    };

    setGroups((prev) => [newGroup, ...prev]);

    pushNotification({
      userId: currentUser.id,
      type: 'GROUP_INVITE',
      title: `Group Created`,
      message: `You successfully created "${newGroup.name}" with ${newGroup.participants.length} members.`,
      groupId: newGroup.id,
    });

    return newGroup;
  };

  const updateGroup = (groupId: string, data: Partial<Group>) => {
    setGroups((prev) => prev.map((g) => (g.id === groupId ? { ...g, ...data } : g)));
  };

  const archiveGroup = (groupId: string) => {
    setGroups((prev) =>
      prev.map((g) => (g.id === groupId ? { ...g, isArchived: !g.isArchived } : g))
    );
  };

  const addGuestToGroup = (
    groupId: string,
    guestData: { name: string; phone?: string; email?: string }
  ): Participant => {
    const newGuest: Participant = {
      id: `p-guest-${Date.now().toString().slice(-4)}`,
      name: `${guestData.name} (Guest)`,
      phone: guestData.phone,
      email: guestData.email,
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150`,
      isGuest: true,
      role: 'member',
      status: 'active',
      joinedAt: new Date().toISOString(),
    };

    setGroups((prev) =>
      prev.map((g) => {
        if (g.id === groupId) {
          return {
            ...g,
            participants: [...g.participants, newGuest],
          };
        }
        return g;
      })
    );

    return newGuest;
  };

  const inviteUserToGroup = (groupId: string, userId: string) => {
  const targetUser = users.find((u) => u.id === userId);
  const targetGroup = groups.find((g) => g.id === groupId);

  if (!targetUser || !targetGroup) return;

  // Prevent duplicate invitations or memberships
  const alreadyExists = targetGroup.participants.some(
    (p) => p.userId === userId
  );

  if (alreadyExists) return;

  const newParticipant: Participant = {
    id: `p-${targetUser.name.toLowerCase().replace(/\s+/g, '')}-${Date.now().toString().slice(-4)}`,
    userId: targetUser.id,
    name: targetUser.name,
    email: targetUser.email,
    avatar: targetUser.avatar,
    isGuest: false,
    role: 'member',
    status: 'invited',
    joinedAt: new Date().toISOString(),
  };

  setGroups((prev) =>
    prev.map((g) =>
      g.id === groupId
        ? {
            ...g,
            participants: [...g.participants, newParticipant],
          }
        : g
    )
  );

  pushNotification({
    userId,
    type: 'GROUP_INVITE',
    title: 'Group Invitation',
    message: `${currentUser.name} invited you to join "${targetGroup.name}".`,
    groupId,
  });
};
const acceptGroupInvitation = (groupId: string) => {
  setGroups((prev) =>
    prev.map((g) =>
      g.id === groupId
        ? {
            ...g,
            participants: g.participants.map((p) =>
              p.userId === currentUser.id && p.status === 'invited'
                ? { ...p, status: 'active' }
                : p
            ),
          }
        : g
    )
  );

  setNotifications((prev) =>
    prev.map((n) =>
      n.userId === currentUser.id &&
      n.groupId === groupId &&
      n.type === 'GROUP_INVITE'
        ? { ...n, isRead: true, title: 'Invitation Accepted' }
        : n
    )
  );
};

const declineGroupInvitation = (groupId: string) => {
  setGroups((prev) =>
    prev.map((g) =>
      g.id === groupId
        ? {
            ...g,
            participants: g.participants.map((p) =>
              p.userId === currentUser.id && p.status === 'invited'
                ? { ...p, status: 'declined' }
                : p
            ),
          }
        : g
    )
  );

  setNotifications((prev) =>
    prev.map((n) =>
      n.userId === currentUser.id &&
      n.groupId === groupId &&
      n.type === 'GROUP_INVITE'
        ? { ...n, isRead: true, title: 'Invitation Declined' }
        : n
    )
  );
};
  // Expense actions
  const addExpense = (expenseData: Omit<Expense, 'id' | 'createdAt' | 'createdById'>): Expense => {
    const newExpense: Expense = {
      ...expenseData,
      id: `exp-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      createdById: currentUser.id,
    };

    setExpenses((prev) => [newExpense, ...prev]);

    // Send notifications to group participants
    const targetGroup = groups.find((g) => g.id === expenseData.groupId);
    if (targetGroup) {
      targetGroup.participants.forEach((p) => {
        if (p.userId && p.userId !== currentUser.id) {
          const split = expenseData.splits.find((s) => s.participantId === p.id);
          pushNotification({
            userId: p.userId,
            type: 'EXPENSE_ADDED',
            title: `New Expense in ${targetGroup.name}`,
            message: `${currentUser.name} added "${newExpense.title}" of ${targetGroup.currency}${newExpense.totalAmount}. ${
              split ? `Your share is ${targetGroup.currency}${split.shareAmount}.` : ''
            }`,
            groupId: targetGroup.id,
            expenseId: newExpense.id,
          });
        }
      });
    }

    return newExpense;
  };

  const deleteExpense = (expenseId: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== expenseId));
  };

  // Settlement actions
  const reportPayment = (data: {
    groupId: string;
    payerId: string;
    receiverId: string;
    suggestedAmount: number;
    paidAmount: number;
    paymentMethod: string;
    referenceId?: string;
    proofNote?: string;
  }): SettlementPayment => {
    const newSettlement: SettlementPayment = {
      id: `stl-${Date.now().toString().slice(-6)}`,
      groupId: data.groupId,
      payerId: data.payerId,
      receiverId: data.receiverId,
      suggestedAmount: data.suggestedAmount,
      paidAmount: data.paidAmount,
      status: 'REPORTED',
      paymentMethod: data.paymentMethod,
      referenceId: data.referenceId,
      proofNote: data.proofNote,
      reportedAt: new Date().toISOString(),
    };

    setSettlements((prev) => [newSettlement, ...prev]);

    // Find receiver user to notify them
    const grp = groups.find((g) => g.id === data.groupId);
    const receiverPart = grp?.participants.find((p) => p.id === data.receiverId);
    const payerPart = grp?.participants.find((p) => p.id === data.payerId);

    if (receiverPart?.userId) {
      pushNotification({
        userId: receiverPart.userId,
        type: 'PAYMENT_REPORTED',
        title: 'Payment Reported',
        message: `${payerPart?.name || 'Someone'} reported a payment of ${grp?.currency || '₹'}${data.paidAmount} via ${data.paymentMethod}. Please confirm or dispute.`,
        groupId: data.groupId,
        settlementId: newSettlement.id,
      });
    }

    return newSettlement;
  };

  const confirmPayment = (settlementId: string) => {
    setSettlements((prev) =>
      prev.map((s) => {
        if (s.id === settlementId) {
          return {
            ...s,
            status: 'CONFIRMED',
            confirmedAt: new Date().toISOString(),
          };
        }
        return s;
      })
    );

    // Trigger celebration confetti!
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10B981', '#6366F1', '#3B82F6', '#F59E0B'],
    });

    // Notify payer
    const stl = settlements.find((s) => s.id === settlementId);
    if (stl) {
      const grp = groups.find((g) => g.id === stl.groupId);
      const payerPart = grp?.participants.find((p) => p.id === stl.payerId);
      const receiverPart = grp?.participants.find((p) => p.id === stl.receiverId);

      if (payerPart?.userId) {
        pushNotification({
          userId: payerPart.userId,
          type: 'PAYMENT_CONFIRMED',
          title: 'Payment Confirmed! 🎉',
          message: `${receiverPart?.name || 'Receiver'} confirmed receipt of ${grp?.currency || '₹'}${stl.paidAmount}. Balances have been updated!`,
          groupId: stl.groupId,
          settlementId: stl.id,
        });
      }
    }
  };

  const disputePayment = (settlementId: string, reason: string) => {
    setSettlements((prev) =>
      prev.map((s) => {
        if (s.id === settlementId) {
          return {
            ...s,
            status: 'DISPUTED',
            disputedAt: new Date().toISOString(),
            disputeReason: reason,
          };
        }
        return s;
      })
    );

    const stl = settlements.find((s) => s.id === settlementId);
    if (stl) {
      const grp = groups.find((g) => g.id === stl.groupId);
      const payerPart = grp?.participants.find((p) => p.id === stl.payerId);
      if (payerPart?.userId) {
        pushNotification({
          userId: payerPart.userId,
          type: 'PAYMENT_DISPUTED',
          title: 'Payment Disputed ⚠️',
          message: `Your payment was flagged: "${reason}". Please review details.`,
          groupId: stl.groupId,
          settlementId: stl.id,
        });
      }
    }
  };

  // Notification actions
  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) =>
      prev.map((n) => (n.userId === currentUser.id ? { ...n, isRead: true } : n))
    );
  };

  // AI assistant handler
  const sendAiQuery = async (query: string, activeGroupId?: string) => {
    if (!query.trim()) return;

    const userMsg: AIMessage = {
      id: `ai-user-${Date.now()}`,
      sender: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setAiMessages((prev) => [...prev, userMsg]);
    setIsAiThinking(true);

    // Realistic delay simulating fast LLM inference
    await new Promise((res) => setTimeout(res, 600));

    const aiRes = processAssistantQuery(
      query,
      currentUser,
      groups,
      expenses,
      settlements,
      activeGroupId
    );

    const assistantMsg: AIMessage = {
      id: `ai-bot-${Date.now()}`,
      sender: 'assistant',
      content: aiRes.answer,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      relatedData: aiRes.relatedData,
    };

    setAiMessages((prev) => [...prev, assistantMsg]);
    setIsAiThinking(false);
  };

  const clearAiChat = () => {
    setAiMessages([
      {
        id: 'ai-welcome',
        sender: 'assistant',
        content: `Chat cleared. Ask me any question regarding your group expenses, balances, or pending settlements!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  // Calculation helpers
  const getGroupBalances = (groupId: string): ParticipantBalance[] => {
    const grp = groups.find((g) => g.id === groupId);
    if (!grp) return [];
    return calculateGroupBalances(grp, expenses, settlements);
  };

  const getGroupSettlementSuggestions = (groupId: string): SuggestedTransfer[] => {
    const balances = getGroupBalances(groupId);
    return generateOptimizedSettlements(balances);
  };

  const getUserNetFinancials = () => {
    let totalPaid = 0;
    let totalOwed = 0;
    let totalReceivable = 0;
    let activeCount = 0;

    for (const grp of groups) {
      if (grp.isArchived) continue;

      const myParticipant = grp.participants.find(
        (p) => p.userId === currentUser.id || p.name.toLowerCase() === currentUser.name.toLowerCase()
      );
      if (!myParticipant) continue;

      activeCount++;
      const balances = calculateGroupBalances(grp, expenses, settlements);
      const myBal = balances.find((b) => b.participantId === myParticipant.id);

      if (myBal) {
        totalPaid += myBal.totalPaid;
        if (myBal.netBalance > 0.009) {
          totalReceivable += myBal.netBalance;
        } else if (myBal.netBalance < -0.009) {
          totalOwed += Math.abs(myBal.netBalance);
        }
      }
    }

    return {
      totalPaid: roundToTwo(totalPaid),
      totalOwed: roundToTwo(totalOwed),
      totalReceivable: roundToTwo(totalReceivable),
      netBalance: roundToTwo(totalReceivable - totalOwed),
      activeGroupsCount: activeCount,
    };
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        users,
        groups,
        expenses,
        settlements,
        notifications,
        unreadNotifsCount,
        aiMessages,
        isAiThinking,
        createGroup,
        updateGroup,
        archiveGroup,
        addGuestToGroup,
        inviteUserToGroup,
        acceptGroupInvitation,
        declineGroupInvitation,
        addExpense,
        deleteExpense,
        reportPayment,
        confirmPayment,
        disputePayment,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        sendAiQuery,
        clearAiChat,
        getGroupBalances,
        getGroupSettlementSuggestions,
        getUserNetFinancials,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
