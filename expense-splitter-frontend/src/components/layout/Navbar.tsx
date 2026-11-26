import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  Bell,
  PlusCircle,
  Users,
  PieChart,
  Layers,
  ShieldCheck,
  ChevronDown,
  Menu,
  X,
  CreditCard,
  Check,
} from 'lucide-react';
import { NotificationDropdown } from '../notifications/NotificationDropdown';
import { Badge } from '../common/Badge';
import { RelatableImage } from '../common/RelatableImage';

interface NavbarProps {
  onOpenAddExpense: () => void;
  onOpenAiChat: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAddExpense, onOpenAiChat }) => {
  const { currentUser, setCurrentUser, users, unreadNotifsCount } = useApp();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Dashboard', path: '/dashboard', icon: Layers },
    { label: 'Groups', path: '/groups', icon: Users },
    { label: 'Expenses', path: '/expenses', icon: PlusCircle },
    { label: 'Settlements', path: '/settlements', icon: CreditCard },
    { label: 'Analytics', path: '/analytics', icon: PieChart },
  ];

  if (currentUser.role === 'ADMIN') {
    navLinks.push({ label: 'Platform Admin', path: '/admin', icon: ShieldCheck });
  }

  const isActive = (path: string) => {
    if (path === '/dashboard' && location.pathname === '/') return true;
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0d1224]/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 h-16 sm:h-18">
          {/* Brand Logo */}
          <div className="flex items-center gap-6">
            <Link to="/dashboard" className="flex items-center gap-2.5 shrink-0 group">
              <div className="w-10 h-10 shrink-0 flex items-center justify-center" aria-label="Fairshare logo">
                <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <circle cx="17" cy="24" r="15" stroke="#60A5FA" strokeWidth="4.5" />
                  <circle cx="31" cy="24" r="15" stroke="#34D399" strokeWidth="4.5" />
                </svg>
              </div>
              <div className="hidden min-[420px]:flex flex-col">
                <span className="font-black text-xl tracking-tight text-white flex items-center gap-1.5">
                  Fairshare
                  <span className="inline-flex items-center justify-center shrink-0 w-9 h-4 leading-none text-[10px] font-extrabold rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase tracking-wider">
                    AI
                  </span>
                </span>
                <span className="hidden md:inline text-[10px] font-medium text-slate-400 whitespace-nowrap">
                  Smart Bill Settlement & Expense Engine
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-1.5 px-3 py-2 whitespace-nowrap text-xs font-semibold rounded-full transition-all ${
                      active
                        ? 'text-white bg-gradient-to-r from-indigo-600 to-purple-600 shadow-md shadow-indigo-900/50'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    <Icon className={`hidden ${active ? 'text-white' : 'text-slate-400'}`} />
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Action Icons & Persona Switcher */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Quick Add Expense Button */}
            <button
              onClick={onOpenAddExpense}
              className="hidden sm:inline-flex items-center gap-1.5 h-10 px-4 whitespace-nowrap rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-900/40 transition-all active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              Add Expense
            </button>

            {/* AI Assistant Pill Button */}
            <button
              onClick={onOpenAiChat}
              className="inline-flex items-center gap-1.5 h-10 px-3 sm:px-4 whitespace-nowrap rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:brightness-110 text-white text-xs font-bold shadow-md shadow-purple-900/40 ring-1 ring-white/20 transition-all active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-amber-300 motion-safe:animate-pulse" />
              <span className="hidden sm:inline">Ask AI</span>
              <span className="sm:hidden">AI</span>
            </button>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="relative w-10 h-10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/[0.1] rounded-full transition-colors border border-white/10 bg-white/5"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifsCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center ring-2 ring-[#0d1224]">
                    {unreadNotifsCount}
                  </span>
                )}
              </button>
              <NotificationDropdown
                isOpen={isNotifOpen}
                onClose={() => setIsNotifOpen(false)}
              />
            </div>

            {/* User Persona Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 p-1 sm:pr-2.5 rounded-full border border-white/10 hover:border-purple-400/60 hover:bg-white/[0.1] transition-all text-left bg-white/5"
              >
                <RelatableImage
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  type="avatar"
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-purple-400/60"
                />
                <div className={`hidden lg:block whitespace-nowrap ${navLinks.length > 5 ? 'xl:hidden' : ''}`}>
                  <div className="text-xs font-extrabold text-white flex items-center gap-1">
                    {currentUser.name}
                    {currentUser.role === 'ADMIN' && (
                      <span className="text-[9px] bg-amber-500/20 text-amber-300 border border-amber-500/40 px-1.5 py-0.2 rounded font-black">Admin</span>
                    )}
                  </div>
                  <div className="text-[10px] text-purple-300 font-bold">Switch role ▾</div>
                </div>
                <ChevronDown className={`hidden sm:block w-4 h-4 text-slate-400 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isUserMenuOpen && (
                <div className="fixed right-3 top-16 sm:absolute sm:right-0 sm:top-full mt-2 w-80 max-w-[calc(100vw-1.5rem)] border border-white/10 glass-card rounded-2xl shadow-2xl py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-4 pb-2.5 border-b border-white/10">
                    <p className="text-[11px] font-black uppercase tracking-wider text-purple-400">
                      Switch Role & Test Flows
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Instantly test creditor, debtor, or admin perspectives
                    </p>
                  </div>

                  <div className="p-1.5 space-y-1 max-h-[55vh] overflow-y-auto">
                    {users.map((u) => {
                      const isSelected = u.id === currentUser.id;
                      return (
                        <button
                          key={u.id}
                          onClick={() => {
                            setCurrentUser(u);
                            setIsUserMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left hover:bg-white/[0.08] transition-colors ${
                            isSelected ? 'bg-purple-600/20 text-purple-300 font-bold' : 'text-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <RelatableImage
                              src={u.avatar}
                              alt={u.name}
                              type="avatar"
                              className="w-9 h-9 shrink-0 rounded-full object-cover ring-1 ring-purple-400/30"
                            />
                            <div className="min-w-0">
                              <div className="text-xs font-black text-white flex items-center gap-1.5">
                                {u.name}
                                {u.role === 'ADMIN' && (
                                  <Badge variant="amber" size="sm">Admin</Badge>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-400 truncate">{u.email}</div>
                            </div>
                          </div>
                          {isSelected && <Check className="w-4 h-4 shrink-0 text-purple-400" />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-2 mt-1 border-t border-white/10 px-4">
                    <Link
                      to="/"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="text-xs font-bold text-slate-300 hover:text-purple-300 block py-1"
                    >
                      ← Back to Landing Page
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden w-10 h-10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/[0.1] rounded-full"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-[#0d1224]/95 backdrop-blur-xl border-t border-white/10 px-4 pt-3 pb-4 space-y-1.5 max-h-[calc(100vh-4rem)] overflow-y-auto">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition-colors ${
                  active ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white' : 'text-slate-300 hover:bg-white/[0.08]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenAddExpense();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-black shadow-md shadow-purple-600/30"
            >
              <PlusCircle className="w-4 h-4" />
              Add Expense
            </button>
          </div>
        </div>
      )}
    </header>
  );
};