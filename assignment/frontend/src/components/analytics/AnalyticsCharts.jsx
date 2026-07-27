import React from 'react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  PieChart, Pie, Cell, BarChart, Bar, Legend, CartesianGrid 
} from 'recharts';
import { BarChart3, Globe, Mail, TrendingUp, PieChart as PieIcon } from 'lucide-react';

const COLORS = ['#0c8ee9', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899', '#6366f1'];

export const AnalyticsCharts = ({ analyticsData }) => {
  if (!analyticsData) {
    return <div className="p-8 text-center text-slate-400">Loading analytics charts...</div>;
  }

  const { leads_by_country, leads_by_category, monthly_trend, email_delivery_stats } = analyticsData;

  const pieData = Object.keys(email_delivery_stats || {}).map(key => ({
    name: key,
    value: email_delivery_stats[key]
  }));

  return (
    <div className="space-y-6">
      {/* Top Row: Lead Growth & Email Outcome */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lead Growth Trend Area Chart */}
        <div className="lg:col-span-2 p-6 rounded-3xl glass-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-brand-500" /> Lead Acquisition & Email Outreach Timeline
            </h3>
            <span className="text-xs text-slate-400">Last 6 Months</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthly_trend}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0c8ee9" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#0c8ee9" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorEmails" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                />
                <Area type="monotone" dataKey="leads" name="Leads Collected" stroke="#0c8ee9" fillOpacity={1} fill="url(#colorLeads)" strokeWidth={2.5} />
                <Area type="monotone" dataKey="emails_sent" name="Emails Dispatched" stroke="#10b981" fillOpacity={1} fill="url(#colorEmails)" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Email Delivery Outcome Pie Chart */}
        <div className="p-6 rounded-3xl glass-card space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <PieIcon className="w-5 h-5 text-amber-500" /> Email Delivery Status
          </h3>

          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row: Countries Breakdown & Category Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Countries Breakdown Bar Chart */}
        <div className="p-6 rounded-3xl glass-card space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-emerald-500" /> Leads Distribution by Country
          </h3>

          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leads_by_country}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="country" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff' }} />
                <Bar dataKey="count" name="Leads" fill="#0c8ee9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Business Categories Breakdown */}
        <div className="p-6 rounded-3xl glass-card space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-purple-500" /> Business Categories Breakdown
          </h3>

          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leads_by_category} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis type="number" stroke="#94a3b8" fontSize={12} />
                <YAxis dataKey="category" type="category" stroke="#94a3b8" fontSize={11} width={130} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff' }} />
                <Bar dataKey="count" name="Count" fill="#f59e0b" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
