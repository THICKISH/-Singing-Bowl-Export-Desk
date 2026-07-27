import React from 'react';
import { X, Globe, Mail, Phone, MapPin, Star, Linkedin, Facebook, Instagram, Twitter, Calendar, ShieldCheck } from 'lucide-react';
import { getCountryFlag, getStatusBadgeColor, formatDate } from '../../utils/formatters';

export const LeadDetailModal = ({ lead, onClose, onSendEmail }) => {
  if (!lead) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl glass-dropdown rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-600 text-white font-extrabold text-lg flex items-center justify-center shadow-lg">
              {lead.business_name.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                {lead.business_name}
                <span className={`px-2.5 py-0.5 rounded-full border text-xs font-bold uppercase ${getStatusBadgeColor(lead.status)}`}>
                  {lead.status || 'New'}
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">{lead.category || 'Wholesale & Export Partner'}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contact Info & Location Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400">Contact Information</h4>
            
            <div className="space-y-2 text-xs">
              <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
                <Mail className="w-4 h-4 text-emerald-500" />
                <span className="font-mono">{lead.email || 'No email extracted'}</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
                <Phone className="w-4 h-4 text-brand-500" />
                <span>{lead.phone || 'No phone number'}</span>
              </div>
              {lead.website && (
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-amber-500" />
                  <a href={lead.website} target="_blank" rel="noreferrer" className="text-brand-500 hover:underline truncate">
                    {lead.website}
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400">Location & Metrics</h4>
            
            <div className="space-y-2 text-xs">
              <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
                <span>{getCountryFlag(lead.country)}</span>
                <span className="font-semibold">{lead.country}</span>
                {lead.city && <span>({lead.city}, {lead.state})</span>}
              </div>
              <div className="flex items-center space-x-2 text-amber-500">
                <Star className="w-4 h-4 fill-amber-500" />
                <span className="font-bold">{lead.rating || 4.5} rating</span>
                <span className="text-slate-400">({lead.reviews || 0} reviews)</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-400">
                <Calendar className="w-4 h-4" />
                <span>Collected: {formatDate(lead.created_at)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div>
          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-2">Social Media Profiles</h4>
          <div className="flex flex-wrap gap-3">
            {lead.linkedin ? (
              <a href={lead.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600/10 text-blue-500 border border-blue-500/20 text-xs font-semibold hover:bg-blue-600/20">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            ) : null}
            {lead.facebook ? (
              <a href={lead.facebook} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold hover:bg-blue-500/20">
                <Facebook className="w-4 h-4" /> Facebook
              </a>
            ) : null}
            {lead.instagram ? (
              <a href={lead.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-500/10 text-pink-500 border border-pink-500/20 text-xs font-semibold hover:bg-pink-500/20">
                <Instagram className="w-4 h-4" /> Instagram
              </a>
            ) : null}
            {!lead.linkedin && !lead.facebook && !lead.instagram && (
              <p className="text-xs text-slate-400 italic">No social media links detected during website extraction.</p>
            )}
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Close
          </button>

          {lead.email && (
            <button
              onClick={() => {
                onClose();
                if (onSendEmail) onSendEmail(lead);
              }}
              className="px-4 py-2 rounded-xl btn-gradient-primary text-xs font-bold flex items-center space-x-1.5"
            >
              <Mail className="w-4 h-4" />
              <span>Send Direct Email</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
