import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Bell,
  CheckCheck,
  Clock,
  ExternalLink,
  CreditCard,
  PlusCircle,
  Users,
  AlertTriangle,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead, currentUser } = useApp();
  const [filter, setFilter] = useState<'ALL' | 'UNREAD'>('ALL');
  const navigate = useNavigate();

  const userNotifications = notifications.filter(
    (n) => n.userId === currentUser.id || !n.userId
  );

  const filteredNotifs = userNotifications.filter(
    (n) => filter === 'ALL' || !n.isRead
  );

  const getIcon = (type: string) => {
    switch (type) {
      case 'PAYMENT_REPORTED':
      case 'PAYMENT_CONFIRMED':
        return <CreditCard className="w-5 h-5 text-emerald-600" />;
      case 'PAYMENT_DISPUTED':
        return <AlertTriangle className="w-5 h-5 text-rose-600" />;
      case 'EXPENSE_ADDED':
      case 'EXPENSE_UPDATED':
        return <PlusCircle className="w-5 h-5 text-blue-600" />;
      case 'GROUP_INVITE':
        return <Users className="w-5 h-5 text-purple-600" />;
      default:
        return <Bell className="w-5 h-5 text-slate-500" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            Notification Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
            Audit logs of expense creations, settlement suggestions, and payment approvals
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-white border-2 border-slate-200 rounded-xl p-1 text-xs font-bold shadow-2xs">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-3.5 py-1.5 rounded-lg transition-colors ${
                filter === 'ALL' ? 'bg-blue-600 text-white' : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              All ({userNotifications.length})
            </button>
            <button
              onClick={() => setFilter('UNREAD')}
              className={`px-3.5 py-1.5 rounded-lg transition-colors ${
                filter === 'UNREAD' ? 'bg-blue-600 text-white' : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              Unread ({userNotifications.filter((n) => !n.isRead).length})
            </button>
          </div>

          <button
            onClick={markAllNotificationsAsRead}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border-2 border-slate-200 text-slate-800 hover:bg-slate-50 text-xs font-bold shadow-2xs transition-colors"
          >
            <CheckCheck className="w-4 h-4 text-blue-600" />
            Mark all read
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-md divide-y divide-slate-100 overflow-hidden">
        {filteredNotifs.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-xs font-bold">
            <Bell className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            No notifications in this view.
          </div>
        ) : (
          filteredNotifs.map((notif) => (
            <div
              key={notif.id}
              onClick={() => {
                markNotificationAsRead(notif.id);
                if (notif.settlementId) navigate('/settlements');
                else if (notif.groupId) navigate(`/groups/${notif.groupId}`);
              }}
              className={`p-5 hover:bg-blue-50/40 transition-colors cursor-pointer flex items-start gap-4 ${
                !notif.isRead ? 'bg-blue-50/20' : ''
              }`}
            >
              <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0 mt-0.5 border border-slate-200">
                {getIcon(notif.type)}
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-slate-950 flex items-center gap-2">
                    {notif.title}
                    {!notif.isRead && (
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                    )}
                  </h3>
                  <span className="text-xs font-bold text-slate-400 shrink-0 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {notif.timestamp}
                  </span>
                </div>

                <p className="text-xs text-slate-700 mt-1 font-medium leading-relaxed">
                  {notif.message}
                </p>

                {(notif.groupId || notif.settlementId) && (
                  <span className="inline-flex items-center gap-1 text-xs font-black text-blue-600 mt-2 hover:underline">
                    View linked record <ExternalLink className="w-3 h-3" />
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
