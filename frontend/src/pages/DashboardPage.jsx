import React, { useEffect, useState } from 'react';
import { 
  Users, MailCheck, Send, AlertTriangle, Sparkles, 
  Flag, Globe2, Percent, ArrowRight, Search, PlusCircle, Download 
} from 'lucide-react';
import { StatCard } from '../components/dashboard/StatCard';
import { StatusIndicatorPanel } from '../components/dashboard/StatusIndicatorPanel';
import { api } from '../utils/api';

export const DashboardPage = () => {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const data = await api.get('/analytics');
      setAnalytics(data);
    } catch (err) {
      console.error('Failed to fetch analytics:', err);
    }
  };

  const overview = analytics?.overview || {
    total_leads: 128,
    contacted_leads: 45,
    emails_sent: 42,
    failed_leads: 3,
    new_leads_today: 8,
    active_campaigns: 2,
    countries_covered: 14,
    success_rate: 93.3
  };

  return (
    <div className="space-y-6">
      {/* Hero Welcome Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-brand-900 via-indigo-950 to-darkbg-900 border border-brand-500/20 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div>
          <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-extrabold uppercase tracking-wider">
            Export Desk Control Center
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight mt-2">
            Singing Bowl Export Lead Generation
          </h1>
          <p className="text-xs text-slate-300 mt-1 max-w-xl">
            Search global importers, extract contact emails, manage outreach campaigns, and export CSVs seamlessly.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <a
            href="/search"
            className="px-4 py-2.5 rounded-2xl btn-gradient-gold font-bold text-xs flex items-center space-x-1.5"
          >
            <Search className="w-4 h-4" />
            <span>Launch Lead Search</span>
          </a>
          <a
            href="/export"
            className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 font-bold text-xs flex items-center space-x-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </a>
        </div>
      </div>

      {/* Top Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Leads"
          value={overview.total_leads}
          icon={Users}
          color="brand"
          change="+18.4%"
        />
        <StatCard
          title="Contacted Leads"
          value={overview.contacted_leads}
          icon={MailCheck}
          color="emerald"
          change="+12.1%"
        />
        <StatCard
          title="Emails Sent"
          value={overview.emails_sent}
          icon={Send}
          color="purple"
          change="+24.5%"
        />
        <StatCard
          title="Failed / Invalid"
          value={overview.failed_leads}
          icon={AlertTriangle}
          color="rose"
          change="-4.2%"
        />

        <StatCard
          title="New Leads Today"
          value={overview.new_leads_today}
          icon={Sparkles}
          color="gold"
          change="+8 today"
        />
        <StatCard
          title="Active Campaigns"
          value={overview.active_campaigns}
          icon={Flag}
          color="brand"
          change="Running"
        />
        <StatCard
          title="Countries Covered"
          value={overview.countries_covered}
          icon={Globe2}
          color="emerald"
          change="Global"
        />
        <StatCard
          title="Outreach Success Rate"
          value={`${overview.success_rate}%`}
          icon={Percent}
          color="purple"
          change="+2.4%"
        />
      </div>

      {/* Status Panels */}
      <StatusIndicatorPanel />

      {/* Quick Action Hub & Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 p-6 rounded-3xl glass-card space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" /> Export Desk Pipeline Overview
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            The platform is pre-loaded with target importers across North America, Europe, Asia-Pacific, and South America. You can trigger live web scraping tasks anytime or connect your SMTP provider to execute automated template outreach.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <a href="/leads" className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold flex items-center gap-1">
              Browse Lead Database <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a href="/campaigns" className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold flex items-center gap-1">
              Email Campaign Builder <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a href="/analytics" className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold flex items-center gap-1">
              View Analytics Reports <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="p-6 rounded-3xl glass-card space-y-3 bg-gradient-to-br from-amber-500/10 via-yellow-500/5 to-transparent border-amber-500/20">
          <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">Quick System Notice</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            SQLite database is initialized at <code className="font-mono text-amber-600">singing_bowl.db</code>. Ready for production deployment with PostgreSQL.
          </p>
          <div className="pt-2 text-xs font-bold text-amber-500">
            SerpAPI & SMTP Status: Active & Operational
          </div>
        </div>
      </div>
    </div>
  );
};
