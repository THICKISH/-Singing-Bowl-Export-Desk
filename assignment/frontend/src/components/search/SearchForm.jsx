import React, { useState } from 'react';
import { 
  Search, Globe, Filter, Sliders, ToggleLeft, ToggleRight, 
  Layers, ShieldCheck, Mail, Phone, Share2, Sparkles, Send
} from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../utils/api';

const COUNTRIES_LIST = [
  'USA', 'Canada', 'UK', 'Australia', 'Germany', 'France', 'Italy', 'Spain',
  'India', 'Japan', 'China', 'Nepal', 'Brazil', 'Mexico', 'Netherlands',
  'Switzerland', 'Norway', 'Sweden', 'Denmark', 'Belgium', 'Singapore',
  'Malaysia', 'Thailand', 'Sri Lanka', 'Pakistan', 'UAE', 'Saudi Arabia', 'South Africa', 'All Countries'
];

export const SearchForm = ({ onSearchStarted }) => {
  const [keyword, setKeyword] = useState('Singing Bowl Importers');
  const [selectedCountries, setSelectedCountries] = useState(['USA', 'Germany', 'Nepal']);
  const [category, setCategory] = useState('Wholesale & Handicrafts');
  const [limit, setLimit] = useState(10);
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [crawlDepth, setCrawlDepth] = useState(2);
  const [timeout, setTimeoutVal] = useState(15);

  // Toggles
  const [exactMatch, setExactMatch] = useState(false);
  const [emailVerification, setEmailVerification] = useState(true);
  const [includeSocial, setIncludeSocial] = useState(true);
  const [extractPhone, setExtractPhone] = useState(true);

  const toggleCountry = (country) => {
    if (country === 'All Countries') {
      setSelectedCountries(['All Countries']);
      return;
    }

    const filtered = selectedCountries.filter(c => c !== 'All Countries');
    if (filtered.includes(country)) {
      setSelectedCountries(filtered.filter(c => c !== country));
    } else {
      setSelectedCountries([...filtered, country]);
    }
  };

  const handleStartSearch = async (e) => {
    e.preventDefault();
    if (!keyword.trim()) {
      toast.error('Please enter a business keyword!');
      return;
    }

    if (selectedCountries.length === 0) {
      toast.error('Please select at least one target country!');
      return;
    }

    const payload = {
      keyword,
      countries: selectedCountries,
      category,
      limit: Number(limit),
      city,
      state,
      zip_code: zipCode,
      website_crawl_depth: Number(crawlDepth),
      timeout: Number(timeoutVal),
      exact_match: exactMatch,
      email_verification: emailVerification,
      include_social: includeSocial,
      extract_phone: extractPhone
    };

    try {
      const response = await api.post('/search', payload);
      toast.success(`Lead generation task launched! Task ID: #${response.task_id}`);
      if (onSearchStarted) {
        onSearchStarted(response.task_id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleStartSearch} className="p-6 rounded-3xl glass-card space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800/80 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            Lead Generation Search Desk
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Configure query parameters, multi-country targeting, and deep website scraper depth.
          </p>
        </div>
      </div>

      {/* Keyword & Category */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Target Keyword *
          </label>
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="e.g. Singing Bowl Distributors, Sound Healing Center"
              className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm font-medium focus:ring-2 focus:ring-brand-500 outline-none transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Business Category
          </label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. Wholesale, Spa & Wellness, Handicrafts"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm font-medium focus:ring-2 focus:ring-brand-500 outline-none transition-all"
          />
        </div>
      </div>

      {/* Multi-Select Countries */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          Target Countries ({selectedCountries.length} selected)
        </label>
        <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
          {COUNTRIES_LIST.map((country) => {
            const isSelected = selectedCountries.includes(country);
            return (
              <button
                type="button"
                key={country}
                onClick={() => toggleCountry(country)}
                className={`px-3 py-1 rounded-xl text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20 scale-105'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {country}
              </button>
            );
          })}
        </div>
      </div>

      {/* Location specifics & Limit */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">City</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Berlin"
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-medium outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">State / Region</label>
          <input
            type="text"
            value={state}
            onChange={(e) => setState(e.target.value)}
            placeholder="e.g. California"
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-medium outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Limit (Leads)</label>
          <select
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-medium outline-none"
          >
            <option value={5}>5 Leads</option>
            <option value={10}>10 Leads</option>
            <option value={25}>25 Leads</option>
            <option value={50}>50 Leads</option>
            <option value={100}>100 Leads</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Crawl Depth</label>
          <select
            value={crawlDepth}
            onChange={(e) => setCrawlDepth(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-medium outline-none"
          >
            <option value={1}>1 Level (Homepage only)</option>
            <option value={2}>2 Levels (+ Contact page)</option>
            <option value={3}>3 Levels (Deep Crawl)</option>
          </select>
        </div>
      </div>

      {/* Feature Toggles */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
        <button
          type="button"
          onClick={() => setEmailVerification(!emailVerification)}
          className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-all ${
            emailVerification
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
              : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-400'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Mail className="w-4 h-4" /> Extract Emails
          </span>
          {emailVerification ? <ToggleRight className="w-5 h-5 text-emerald-500" /> : <ToggleLeft className="w-5 h-5" />}
        </button>

        <button
          type="button"
          onClick={() => setIncludeSocial(!includeSocial)}
          className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-all ${
            includeSocial
              ? 'bg-brand-500/10 border-brand-500/30 text-brand-600 dark:text-brand-400'
              : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-400'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Share2 className="w-4 h-4" /> Social Profiles
          </span>
          {includeSocial ? <ToggleRight className="w-5 h-5 text-brand-500" /> : <ToggleLeft className="w-5 h-5" />}
        </button>

        <button
          type="button"
          onClick={() => setExtractPhone(!extractPhone)}
          className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-all ${
            extractPhone
              ? 'bg-purple-500/10 border-purple-500/30 text-purple-600 dark:text-purple-400'
              : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-400'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Phone className="w-4 h-4" /> Phone Numbers
          </span>
          {extractPhone ? <ToggleRight className="w-5 h-5 text-purple-500" /> : <ToggleLeft className="w-5 h-5" />}
        </button>

        <button
          type="button"
          onClick={() => setExactMatch(!exactMatch)}
          className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-all ${
            exactMatch
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400'
              : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-400'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Exact Match Only
          </span>
          {exactMatch ? <ToggleRight className="w-5 h-5 text-amber-500" /> : <ToggleLeft className="w-5 h-5" />}
        </button>
      </div>

      {/* Action Button */}
      <div className="pt-3">
        <button
          type="submit"
          className="w-full py-3.5 rounded-2xl btn-gradient-primary font-bold text-sm flex items-center justify-center space-x-2"
        >
          <Search className="w-5 h-5" />
          <span>Launch Search & Extraction Engine</span>
        </button>
      </div>
    </form>
  );
};
