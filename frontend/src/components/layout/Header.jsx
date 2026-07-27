import React, { useState } from 'react';
import { 
  Bell, Moon, Sun, Search, Settings, ShieldCheck, 
  Globe, Mail, Zap, User, Disc 
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useApp } from '../../context/AppContext';

export const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { systemHealth, notifications, markNotificationsRead } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 h-16 glass-panel border-b border-slate-200/80 dark:border-slate-800/80 px-6 flex items-center justify-between">
      {/* Top Left: SB Logo & Title */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-yellow-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 text-white font-bold text-lg">
          <Disc className="w-6 h-6 animate-spin-slow" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            Singing Bowl Export Desk
            <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-500 border border-brand-500/20">
              PRO SaaS
            </span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
            Global Lead Generation & Automated Email Outreach Engine
          </p>
        </div>
      </div>

      {/* Top Right: Status indicators, Theme, Notifications, Profile */}
      <div className="flex items-center space-x-4">
        {/* Live System Status Badges */}
        <div className="hidden md:flex items-center space-x-3 text-xs">
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-medium">API: {systemHealth.search_api?.status || 'Active'}</span>
          </div>

          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
            <Mail className="w-3.5 h-3.5" />
            <span className="font-medium">SMTP: {systemHealth.email_server?.status || 'Ready'}</span>
          </div>
        </div>

        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
        </button>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900"></span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 glass-dropdown rounded-2xl p-4 shadow-2xl z-50">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-3">
                <h3 className="font-semibold text-sm">Notifications</h3>
                <button onClick={markNotificationsRead} className="text-xs text-brand-500 hover:underline">
                  Mark all read
                </button>
              </div>
              <div className="space-y-3">
                {notifications.map(n => (
                  <div key={n.id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 text-xs">
                    <p className="font-medium text-slate-800 dark:text-slate-200">{n.title}</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar */}
        <div className="relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-xs flex items-center justify-center shadow-md">
              ED
            </div>
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-2 w-56 glass-dropdown rounded-2xl p-3 shadow-2xl z-50">
              <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-800 mb-2">
                <p className="font-semibold text-sm">Export Manager</p>
                <p className="text-xs text-slate-400">admin@singingbowl.com</p>
              </div>
              <div className="space-y-1 text-xs">
                <a href="/settings" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Settings className="w-4 h-4 text-slate-400" />
                  <span>Account Settings</span>
                </a>
                <a href="/help" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <ShieldCheck className="w-4 h-4 text-slate-400" />
                  <span>Security & License</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
