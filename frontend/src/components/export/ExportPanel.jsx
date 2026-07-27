import React, { useState } from 'react';
import { Download, FileSpreadsheet, Filter, CheckCircle2, Globe, Mail, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';

export const ExportPanel = () => {
  const [preset, setPreset] = useState('all');
  const [selectedCountry, setSelectedCountry] = useState('All Countries');
  const [selectedStatus, setSelectedStatus] = useState('All Statuses');

  const handleExport = () => {
    let url = '/api/v1/export/csv?';
    
    if (preset === 'contacted') url += 'only_contacted=true&';
    if (preset === 'failed') url += 'only_failed=true&';
    if (preset === 'usa') url += 'country=USA&';
    if (preset === 'uk') url += 'country=UK&';
    if (preset === 'custom') {
      if (selectedCountry !== 'All Countries') url += `country=${encodeURIComponent(selectedCountry)}&`;
      if (selectedStatus !== 'All Statuses') url += `status=${encodeURIComponent(selectedStatus)}&`;
    }

    toast.success('Generating and downloading CSV file...');
    window.location.href = url;
  };

  return (
    <div className="p-6 rounded-3xl glass-card space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-amber-500" />
            CSV Data Export Center
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Export extracted leads into formatted CSV files generated via Pandas data processing engine.
          </p>
        </div>
      </div>

      {/* Export Filter Presets */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
          Select Export Preset Filter
        </label>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => setPreset('all')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              preset === 'all'
                ? 'bg-brand-500/10 border-brand-500 text-brand-600 dark:text-brand-400 shadow-md'
                : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            <div className="flex items-center justify-between font-bold text-sm">
              <span>All Leads Database</span>
              <FileSpreadsheet className="w-4 h-4" />
            </div>
            <p className="text-xs text-slate-400 mt-1">Export full database with all details.</p>
          </button>

          <button
            type="button"
            onClick={() => setPreset('contacted')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              preset === 'contacted'
                ? 'bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400 shadow-md'
                : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            <div className="flex items-center justify-between font-bold text-sm">
              <span>Only Contacted Leads</span>
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <p className="text-xs text-slate-400 mt-1">Leads that received email outreach.</p>
          </button>

          <button
            type="button"
            onClick={() => setPreset('failed')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              preset === 'failed'
                ? 'bg-rose-500/10 border-rose-500 text-rose-600 dark:text-rose-400 shadow-md'
                : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            <div className="flex items-center justify-between font-bold text-sm">
              <span>Only Failed Leads</span>
              <ShieldAlert className="w-4 h-4" />
            </div>
            <p className="text-xs text-slate-400 mt-1">Leads requiring review or re-scraping.</p>
          </button>

          <button
            type="button"
            onClick={() => setPreset('usa')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              preset === 'usa'
                ? 'bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400 shadow-md'
                : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            <div className="flex items-center justify-between font-bold text-sm">
              <span>USA Businesses Only 🇺🇸</span>
              <Globe className="w-4 h-4" />
            </div>
            <p className="text-xs text-slate-400 mt-1">Filter leads originating in USA.</p>
          </button>

          <button
            type="button"
            onClick={() => setPreset('uk')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              preset === 'uk'
                ? 'bg-purple-500/10 border-purple-500 text-purple-600 dark:text-purple-400 shadow-md'
                : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            <div className="flex items-center justify-between font-bold text-sm">
              <span>UK Businesses Only 🇬🇧</span>
              <Globe className="w-4 h-4" />
            </div>
            <p className="text-xs text-slate-400 mt-1">Filter leads originating in UK.</p>
          </button>

          <button
            type="button"
            onClick={() => setPreset('custom')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              preset === 'custom'
                ? 'bg-amber-500/10 border-amber-500 text-amber-600 dark:text-amber-400 shadow-md'
                : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            <div className="flex items-center justify-between font-bold text-sm">
              <span>Custom Filter Selection</span>
              <Filter className="w-4 h-4" />
            </div>
            <p className="text-xs text-slate-400 mt-1">Specify custom country & status filters.</p>
          </button>
        </div>
      </div>

      {/* Custom Filter Selection Controls */}
      {preset === 'custom' && (
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Select Country</label>
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium outline-none"
            >
              <option value="All Countries">All Countries</option>
              <option value="USA">USA</option>
              <option value="Germany">Germany</option>
              <option value="Nepal">Nepal</option>
              <option value="India">India</option>
              <option value="UK">UK</option>
              <option value="Japan">Japan</option>
              <option value="Switzerland">Switzerland</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Select Workflow Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium outline-none"
            >
              <option value="All Statuses">All Statuses</option>
              <option value="New">New</option>
              <option value="Verified">Verified</option>
              <option value="Contacted">Contacted</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className="pt-3">
        <button
          onClick={handleExport}
          className="w-full py-4 rounded-2xl btn-gradient-gold font-extrabold text-sm flex items-center justify-center space-x-2 shadow-lg"
        >
          <Download className="w-5 h-5" />
          <span>Download Formatted CSV File Now</span>
        </button>
      </div>
    </div>
  );
};
