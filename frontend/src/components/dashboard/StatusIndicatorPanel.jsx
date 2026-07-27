import React from 'react';
import { Search, Server, ShieldCheck, Zap, Mail, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const StatusIndicatorPanel = () => {
  const { systemHealth, fetchHealth } = useApp();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Search API Status Panel */}
      <div className="p-5 rounded-2xl glass-card flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">Search API (Google / SerpAPI)</h4>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 animate-ping"></span>
                {systemHealth.search_api?.status || 'Connected'}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Quota Remaining: <span className="font-semibold text-slate-700 dark:text-slate-200">{systemHealth.search_api?.quota_remaining || 2450} queries</span>
            </p>
          </div>
        </div>
        <button
          onClick={fetchHealth}
          className="p-2 rounded-xl text-slate-400 hover:text-brand-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="Refresh Status"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Email Server (SMTP) Status Panel */}
      <div className="p-5 rounded-2xl glass-card flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-500 border border-blue-500/20">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">Email Server (SMTP)</h4>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-500 border border-blue-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-1 animate-pulse"></span>
                {systemHealth.email_server?.status || 'Ready'}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Daily Limit: <span className="font-semibold text-slate-700 dark:text-slate-200">{systemHealth.email_server?.daily_limit || 500} emails/day</span>
            </p>
          </div>
        </div>
        <a
          href="/settings?tab=smtp"
          className="px-3 py-1.5 rounded-xl text-xs font-medium text-brand-500 hover:bg-brand-500/10 transition-colors"
        >
          Configure
        </a>
      </div>
    </div>
  );
};
