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
    <header className="sticky top-0 z-40 bg-[#0d1224]/85 backdrop-blur-xl border-b border-indigo-500/20 shadow-xl shadow-indigo-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Logo */}
          <div className="flex items-center gap-8">
            <Link to="/dashboard" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/30 group-hover:scale-105 transition-transform">
                <span className="font-black text-base tracking-tight">EQ</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-xl tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-300 group-hover:to-pink-300 transition-all">
                    EquiSplit
                  </span>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border border-purple-400/40 uppercase tracking-widest">
                    AI
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1.5">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl transition-all ${
                      active
                        ? 'text-white bg-gradient-to-r from-indigo-600 to-purple-600 shadow-md shadow-purple-500/30 scale-[1.02] border border-purple-400/30'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-400'}`} />
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Action Icons & Persona Switcher */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Quick Add Expense Button */}
            <button
              onClick={onOpenAddExpense}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white text-xs font-black shadow-md shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95 border border-indigo-400/30"
            >
              <PlusCircle className="w-4 h-4" />
              Add Expense
            </button>

            {/* AI Assistant Pill Button */}
            <button
              onClick={onOpenAiChat}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-black shadow-lg shadow-purple-900/40 transition-all hover:scale-105 border border-purple-400/40"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              <span className="hidden sm:inline">Ask AI</span>
              <span className="sm:hidden">AI</span>
            </button>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="relative p-2.5 text-slate-300 hover:text-white hover:bg-white/[0.1] rounded-xl transition-colors border border-white/10 bg-slate-900/60"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full text-[10px] font-black flex items-center justify-center animate-pulse shadow-md">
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
                className="flex items-center gap-2.5 p-1.5 pl-2.5 rounded-xl border border-white/15 hover:border-purple-400/60 hover:bg-white/[0.1] transition-all text-left bg-slate-900/60 shadow-md backdrop-blur-md"
              >
                <RelatableImage
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  type="avatar"
                  className="w-8 h-8 rounded-xl object-cover ring-2 ring-purple-400/60"
                />
                <div className="hidden lg:block">
                  <div className="text-xs font-extrabold text-white flex items-center gap-1">
                    {currentUser.name}
                    {currentUser.role === 'ADMIN' && (
                      <span className="text-[9px] bg-amber-500/20 text-amber-300 border border-amber-500/40 px-1.5 py-0.2 rounded font-black">Admin</span>
                    )}
                  </div>
                  <div className="text-[10px] text-purple-300 font-bold">Switch role ▾</div>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>

              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 glass-card rounded-2xl shadow-2xl py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-4 pb-2.5 border-b border-white/10">
                    <p className="text-[11px] font-black uppercase tracking-wider text-purple-400">
                      Switch Role & Test Flows
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Instantly test creditor, debtor, or admin perspectives
                    </p>
                  </div>

                  <div className="py-1">
                    {users.map((u) => {
                      const isSelected = u.id === currentUser.id;
                      return (
                        <button
                          key={u.id}
                          onClick={() => {
                            setCurrentUser(u);
                            setIsUserMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-4 py-2.5 text-left hover:bg-white/[0.08] transition-colors ${
                            isSelected ? 'bg-purple-600/20 text-purple-300 font-bold' : 'text-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <RelatableImage
                              src={u.avatar}
                              alt={u.name}
                              type="avatar"
                              className="w-8 h-8 rounded-xl object-cover ring-1 ring-purple-400/30"
                            />
                            <div>
                              <div className="text-xs font-black text-white flex items-center gap-1.5">
                                {u.name}
                                {u.role === 'ADMIN' && (
                                  <Badge variant="amber" size="sm">Admin</Badge>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-400">{u.email}</div>
                            </div>
                          </div>
                          {isSelected && <Check className="w-4 h-4 text-purple-400" />}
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
              className="md:hidden p-2 text-slate-300 hover:bg-white/[0.1] rounded-lg"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0d1224]/95 backdrop-blur-xl border-b border-indigo-500/20 px-4 pt-2 pb-4 space-y-1.5">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-bold rounded-xl ${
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
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-black shadow-md shadow-purple-600/30"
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
