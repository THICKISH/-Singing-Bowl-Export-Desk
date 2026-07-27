import React, { useState, useEffect } from 'react';
import { Key, Server, Save, CheckCircle2, ShieldCheck, Mail, Globe, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../utils/api';

export const SettingsForm = ({ initialTab = 'api' }) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [loading, setLoading] = useState(false);

  // System Settings state
  const [serpapiKey, setSerpapiKey] = useState('');
  const [smtpHost, setSmtpHost] = useState('smtp.gmail.com');
  const [smtpPort, setSmtpPort] = useState(587);
  const [smtpUser, setSmtpUser] = useState('');
  const [smtpPassword, setSmtpPassword] = useState('');
  const [smtpSsl, setSmtpSsl] = useState(false);
  const [smtpTls, setSmtpTls] = useState(true);
  const [dailyLimit, setDailyLimit] = useState(500);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const data = await api.get('/settings');
      setSerpapiKey(data.serpapi_key || '');
      setSmtpHost(data.smtp_host || 'smtp.gmail.com');
      setSmtpPort(data.smtp_port || 587);
      setSmtpUser(data.smtp_user || '');
      setSmtpPassword(data.smtp_password || '');
      setSmtpSsl(data.smtp_ssl || false);
      setSmtpTls(data.smtp_tls !== undefined ? data.smtp_tls : true);
      setDailyLimit(data.daily_limit || 500);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put('/settings', {
        serpapi_key: serpapiKey,
        smtp_host: smtpHost,
        smtp_port: Number(smtpPort),
        smtp_user: smtpUser,
        smtp_password: smtpPassword,
        smtp_ssl: smtpSsl,
        smtp_tls: smtpTls,
        daily_limit: Number(dailyLimit)
      });
      toast.success('System settings updated successfully!');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTestSmtp = async () => {
    try {
      const res = await api.post('/settings/test-smtp', {
        smtp_host: smtpHost,
        smtp_port: Number(smtpPort),
        smtp_user: smtpUser,
        smtp_password: smtpPassword,
        smtp_ssl: smtpSsl,
        smtp_tls: smtpTls
      });
      toast.success(res.message);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 rounded-3xl glass-card space-y-6">
      {/* Header Tabs */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Key className="w-5 h-5 text-brand-500" />
            System & Provider Configurations
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Configure Google SerpAPI keys, SMTP mail servers, daily caps, and application defaults.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveTab('api')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'api'
                ? 'bg-brand-600 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Key className="w-3.5 h-3.5 inline mr-1" /> API Keys
          </button>
          <button
            onClick={() => setActiveTab('smtp')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'smtp'
                ? 'bg-brand-600 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Server className="w-3.5 h-3.5 inline mr-1" /> SMTP Mail Server
          </button>
        </div>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* API Tab Content */}
        {activeTab === 'api' ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-start space-x-3 text-xs">
              <ShieldCheck className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900 dark:text-white">Google SerpAPI Integration: </span>
                <span className="text-slate-600 dark:text-slate-300">
                  Providing a SerpAPI key enables direct live Google Maps business search. If left empty, the application uses its built-in intelligent search fallback engine.
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Google SerpAPI Key
              </label>
              <input
                type="password"
                value={serpapiKey}
                onChange={(e) => setSerpapiKey(e.target.value)}
                placeholder="Enter SerpAPI secret key..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-mono outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
        ) : (
          /* SMTP Tab Content */
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  SMTP Host Address
                </label>
                <input
                  type="text"
                  value={smtpHost}
                  onChange={(e) => setSmtpHost(e.target.value)}
                  placeholder="e.g. smtp.gmail.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-medium outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  SMTP Port
                </label>
                <input
                  type="number"
                  value={smtpPort}
                  onChange={(e) => setSmtpPort(e.target.value)}
                  placeholder="587"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-medium outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  SMTP Username / Email
                </label>
                <input
                  type="text"
                  value={smtpUser}
                  onChange={(e) => setSmtpUser(e.target.value)}
                  placeholder="export@singingbowl.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-medium outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  SMTP Password / App Password
                </label>
                <input
                  type="password"
                  value={smtpPassword}
                  onChange={(e) => setSmtpPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-medium outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Daily Outreach Cap
                </label>
                <input
                  type="number"
                  value={dailyLimit}
                  onChange={(e) => setDailyLimit(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-medium outline-none"
                />
              </div>

              <div className="flex items-center space-x-2 pt-5">
                <input
                  type="checkbox"
                  id="tls_check"
                  checked={smtpTls}
                  onChange={(e) => setSmtpTls(e.target.checked)}
                  className="rounded text-brand-600"
                />
                <label htmlFor="tls_check" className="text-xs font-semibold text-slate-300">Enable STARTTLS (Port 587)</label>
              </div>

              <div className="flex items-center space-x-2 pt-5">
                <input
                  type="checkbox"
                  id="ssl_check"
                  checked={smtpSsl}
                  onChange={(e) => setSmtpSsl(e.target.checked)}
                  className="rounded text-brand-600"
                />
                <label htmlFor="ssl_check" className="text-xs font-semibold text-slate-300">Enable SSL (Port 465)</label>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleTestSmtp}
                className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold hover:bg-slate-300 dark:hover:bg-slate-700"
              >
                Test Connection to SMTP Server
              </button>
            </div>
          </div>
        )}

        {/* Submit */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 rounded-2xl btn-gradient-primary font-bold text-sm flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Configuration Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
};
