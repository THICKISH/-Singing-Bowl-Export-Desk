import React, { useState } from 'react';
import { Mail, Send, Eye, Code, Sparkles, CheckCircle2, AlertCircle, Play, UserCheck, ToggleLeft, ToggleRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../utils/api';

export const CampaignBuilder = ({ selectedLeadIds = [], onCampaignFinished }) => {
  const [subject, setSubject] = useState('Singing Bowl Wholesale & Export Partnership Inquiry - {{company}}');
  const [campaignName, setCampaignName] = useState('Global Wholesale Outreach');
  const [bodyHtml, setBodyHtml] = useState(
`<p>Dear <strong>{{company}}</strong> Team,</p>

<p>I hope this email finds you well in <strong>{{country}}</strong>.</p>

<p>We are direct manufacturers and exporters of authentic handcrafted Himalayan Singing Bowls, Gongs, and Sound Therapy instruments based in Nepal.</p>

<p>We noticed your business at <strong>{{website}}</strong> and would love to offer wholesale export pricing and custom sound bowl catalog for your inventory.</p>

<p>Best regards,<br>
<strong>Singing Bowl Export Desk</strong><br>
Kathmandu, Nepal<br>
<a href="https://singingbowlexport.com">singingbowlexport.com</a></p>`
  );

  const [activeTab, setActiveTab] = useState('editor'); // editor | preview
  const [testEmail, setTestEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [sandboxMode, setSandboxMode] = useState(true); // Sandbox / Simulated mode toggle

  const insertVariable = (varName) => {
    setBodyHtml(prev => prev + ` ${varName} `);
  };

  const handleSendTest = async () => {
    if (!testEmail) {
      toast.error('Please enter a recipient email address for test email.');
      return;
    }
    setSending(true);
    try {
      const res = await api.post('/email/test', {
        recipient_email: testEmail,
        subject: subject.replace('{{company}}', 'Test Company'),
        body_html: bodyHtml.replace('{{company}}', 'Test Company').replace('{{country}}', 'USA').replace('{{website}}', 'example.com')
      });
      toast.success(res.message || `Test email dispatched to ${testEmail}`);
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  const handleLaunchCampaign = async () => {
    if (selectedLeadIds.length === 0) {
      toast.error('Please select leads in the Lead Database first to launch campaign!');
      return;
    }

    setSending(true);
    try {
      const response = await api.post('/email/send-campaign', {
        lead_ids: selectedLeadIds,
        subject,
        body_html: bodyHtml,
        campaign_name: campaignName
      });

      toast.success(`Campaign completed! Sent: ${response.sent}, Failed: ${response.failed}`);
      if (onCampaignFinished) onCampaignFinished();
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="p-6 rounded-3xl glass-card space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Mail className="w-5 h-5 text-brand-500" />
            Email Outreach & Campaign Builder
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Compose rich HTML emails with dynamic tags for personalizing export outreach to worldwide importers.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          {/* Sandbox Toggle */}
          <button
            type="button"
            onClick={() => setSandboxMode(!sandboxMode)}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
              sandboxMode 
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400' 
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-500'
            }`}
            title="Toggle between simulated Sandbox delivery and live SMTP"
          >
            <span>Sandbox Mode</span>
            {sandboxMode ? <ToggleRight className="w-5 h-5 text-amber-500" /> : <ToggleLeft className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setActiveTab('editor')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'editor'
                ? 'bg-brand-600 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Code className="w-3.5 h-3.5 inline mr-1" /> HTML Editor
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'preview'
                ? 'bg-brand-600 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Eye className="w-3.5 h-3.5 inline mr-1" /> Live Preview
          </button>
        </div>
      </div>

      {/* Target Leads Notice */}
      <div className="p-4 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-between">
        <div className="flex items-center space-x-3 text-xs">
          <UserCheck className="w-5 h-5 text-brand-500" />
          <div>
            <span className="font-bold text-slate-900 dark:text-white">Selected Leads for Campaign: </span>
            <span className="font-mono text-brand-500 font-extrabold text-sm">{selectedLeadIds.length} leads</span>
          </div>
        </div>
        <a href="/leads" className="text-xs text-brand-500 font-bold hover:underline">
          Manage Selection in Table →
        </a>
      </div>

      {/* Campaign Name & Subject */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
            Campaign Name
          </label>
          <input
            type="text"
            value={campaignName}
            onChange={(e) => setCampaignName(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm font-medium outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
            Email Subject Template
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm font-medium outline-none"
          />
        </div>
      </div>

      {/* Variables Tag Toolbar */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
          Click to Insert Dynamic Variables
        </label>
        <div className="flex flex-wrap gap-2">
          {['{{company}}', '{{website}}', '{{email}}', '{{country}}', '{{city}}', '{{phone}}'].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => insertVariable(tag)}
              className="px-3 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 text-xs font-mono font-semibold hover:bg-amber-500/20 transition-all"
            >
              + {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Main HTML Editor vs Preview */}
      {activeTab === 'editor' ? (
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
            HTML Body Template
          </label>
          <textarea
            rows={10}
            value={bodyHtml}
            onChange={(e) => setBodyHtml(e.target.value)}
            className="w-full p-4 rounded-2xl bg-slate-950 text-emerald-400 font-mono text-xs border border-slate-800 focus:ring-2 focus:ring-brand-500 outline-none"
          />
        </div>
      ) : (
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
            Rendered Preview (Sample Lead: Himalayan Sound Crafts)
          </label>
          <div 
            className="p-6 rounded-2xl bg-white text-slate-900 border border-slate-200 min-h-[250px] text-sm prose max-w-none"
            dangerouslySetInnerHTML={{
              __html: bodyHtml
                .replace(/{{company}}/g, 'Himalayan Sound Crafts Ltd.')
                .replace(/{{website}}/g, 'himalayansoundcrafts.com')
                .replace(/{{email}}/g, 'info@himalayansoundcrafts.com')
                .replace(/{{country}}/g, 'Nepal')
                .replace(/{{city}}/g, 'Kathmandu')
                .replace(/{{phone}}/g, '+977-1-4701234')
            }}
          />
        </div>
      )}

      {/* Footer Controls: Test Email & Launch */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center space-x-2 w-full md:w-auto">
          <input
            type="email"
            placeholder="test-email@domain.com"
            value={testEmail}
            onChange={(e) => setTestEmail(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs outline-none"
          />
          <button
            type="button"
            onClick={handleSendTest}
            disabled={sending}
            className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold hover:bg-slate-300 dark:hover:bg-slate-700"
          >
            Send Test
          </button>
        </div>

        <button
          type="button"
          onClick={handleLaunchCampaign}
          disabled={sending || selectedLeadIds.length === 0}
          className="w-full md:w-auto px-6 py-3 rounded-2xl btn-gradient-primary font-bold text-sm flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>Launch Campaign to {selectedLeadIds.length} Leads</span>
        </button>
      </div>
    </div>
  );
};
