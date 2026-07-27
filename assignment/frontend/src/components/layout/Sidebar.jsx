import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Search, Database, Mail, BarChart3, 
  Download, Key, Server, Terminal, Activity, HelpCircle, ChevronLeft, ChevronRight
} from 'lucide-react';

export const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { label: 'Lead Search', icon: Search, path: '/search' },
    { label: 'Lead Database', icon: Database, path: '/leads' },
    { label: 'Email Campaign', icon: Mail, path: '/campaigns' },
    { label: 'Analytics', icon: BarChart3, path: '/analytics' },
    { label: 'CSV Export', icon: Download, path: '/export' },
    { label: 'API Settings', icon: Key, path: '/settings?tab=api' },
    { label: 'SMTP Settings', icon: Server, path: '/settings?tab=smtp' },
    { label: 'Logs', icon: Terminal, path: '/logs' },
    { label: 'Help', icon: HelpCircle, path: '/help' },
  ];

  return (
    <aside 
      className={`relative z-20 glass-panel border-r border-slate-200/80 dark:border-slate-800/80 transition-all duration-300 flex flex-col justify-between ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Collapse Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center shadow-md hover:bg-brand-500 transition-transform"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>

      {/* Navigation Links */}
      <div className="p-4 space-y-1.5 overflow-y-auto">
        <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          {!collapsed ? 'Main Menu' : '•••'}
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white shadow-md shadow-brand-500/20'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}
      </div>

      {/* Bottom Status Card */}
      {!collapsed && (
        <div className="p-4 m-4 rounded-2xl bg-gradient-to-br from-amber-500/10 via-yellow-500/5 to-transparent border border-amber-500/20">
          <div className="flex items-center space-x-2 text-xs font-semibold text-amber-600 dark:text-amber-400">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
            <span>Singing Bowl Desk v1.0</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            SQLite/PostgreSQL engine ready. Real-time leads lead engine online.
          </p>
        </div>
      )}
    </aside>
  );
};
