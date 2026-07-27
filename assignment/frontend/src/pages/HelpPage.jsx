import React from 'react';
import { HelpCircle, BookOpen, Search, Mail, Download, ShieldCheck, Database, Zap } from 'lucide-react';

export const HelpPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Help & Platform Documentation
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Usage guide, search engine instructions, SMTP template guidelines, and database architecture.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Lead Search & Scraping */}
        <div className="p-6 rounded-3xl glass-card space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center justify-center font-bold">
            <Search className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
            1. Lead Search & Website Contact Extractor
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Enter business keywords (e.g. <i>Singing Bowl Importers</i> or <i>Handicraft Wholesalers</i>) and select your target export countries. The system queries Google via SerpAPI (or uses its intelligent fallback engine) to discover relevant websites and crawls company homepages and contact pages to harvest email addresses, phone numbers, and social media handles.
          </p>
        </div>

        {/* Email Outreach */}
        <div className="p-6 rounded-3xl glass-card space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-brand-500/10 text-brand-500 border border-brand-500/20 flex items-center justify-center font-bold">
            <Mail className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
            2. Dynamic Email Campaigns
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Compose rich HTML email templates using dynamic tags like <code className="font-mono text-brand-500">&#123;&#123;company&#125;&#125;</code>, <code className="font-mono text-brand-500">&#123;&#123;website&#125;&#125;</code>, and <code className="font-mono text-brand-500">&#123;&#123;country&#125;&#125;</code>. Select target leads from the Lead Database, test your message using the Send Test feature, and execute batch dispatches via your SMTP credentials.
          </p>
        </div>

        {/* CSV Export */}
        <div className="p-6 rounded-3xl glass-card space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center justify-center font-bold">
            <Download className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
            3. CSV Export Center
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Export extracted leads into formatted CSV files anytime. Use predefined filters (Only Contacted, Only Failed, USA Only, UK Only) or specify custom filters by country and workflow status.
          </p>
        </div>

        {/* Database Ready */}
        <div className="p-6 rounded-3xl glass-card space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-500 border border-purple-500/20 flex items-center justify-center font-bold">
            <Database className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
            4. Architecture & Database Ready
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Built on Python FastAPI and SQLAlchemy. Uses SQLite locally for rapid development and zero setup. Easily replace with PostgreSQL in production by updating <code className="font-mono text-amber-500">DATABASE_URL</code> in <code className="font-mono text-amber-500">.env</code>.
          </p>
        </div>
      </div>
    </div>
  );
};
