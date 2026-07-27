import React, { useState } from 'react';
import { 
  Search, Filter, Download, Trash2, Mail, Eye, Star, Globe, 
  ChevronLeft, ChevronRight, ArrowUpDown, CheckSquare, Square, 
  SlidersHorizontal, RefreshCw, RotateCcw, ShieldCheck, Play, AlertOctagon
} from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../utils/api';
import { getCountryFlag, getStatusBadgeColor, formatDate } from '../../utils/formatters';

export const LeadTable = ({ 
  leads = [], 
  total = 0, 
  page = 1, 
  pages = 1, 
  onPageChange,
  onSearchChange,
  onCountryFilter,
  onStatusFilter,
  onSort,
  onSelectLead,
  onBulkDelete,
  onBulkEmail,
  onExportCsv,
  onRefresh,
  loading = false
}) => {
  const [selectedIds, setSelectedIds] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleColumns, setVisibleColumns] = useState({
    business_name: true,
    website: true,
    email: true,
    phone: true,
    country: true,
    category: true,
    rating: true,
    status: true,
    created_at: true,
    actions: true
  });
  const [showColMenu, setShowColMenu] = useState(false);

  const toggleSelectAll = () => {
    if (selectedIds.length === leads.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(leads.map(l => l.id));
    }
  };

  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearchChange) onSearchChange(searchTerm);
  };

  const toggleColumn = (key) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleVerifyEmails = async () => {
    try {
      const payload = selectedIds.length > 0 ? { lead_ids: selectedIds } : {};
      const res = await api.post('/leads/verify-emails', payload);
      toast.success(res.message);
      if (onRefresh) onRefresh();
    } catch (err) {
      console.error(err);
    }
  };

  const handleRetryFailed = async () => {
    try {
      const res = await api.post('/leads/retry-failed');
      toast.success(res.message);
      if (onRefresh) onRefresh();
    } catch (err) {
      console.error(err);
    }
  };

  const handleResetDatabase = async () => {
    if (!window.confirm("CAUTION: Are you sure you want to RESET the entire database? All leads will be deleted.")) return;
    try {
      const res = await api.delete('/leads/reset/all');
      toast.success("Database has been reset completely!");
      if (onRefresh) onRefresh();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Quick Actions Bar */}
      <div className="p-4 rounded-2xl glass-card flex flex-wrap items-center justify-between gap-3 border-l-4 border-brand-500">
        <div className="flex items-center space-x-2 text-xs font-extrabold uppercase tracking-wider text-slate-400">
          <span>Quick Actions Toolbar:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <a
            href="/search"
            className="px-3 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold flex items-center space-x-1 shadow-sm"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search Leads</span>
          </a>

          <button
            type="button"
            onClick={handleVerifyEmails}
            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center space-x-1 shadow-sm"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verify Emails</span>
          </button>

          <button
            type="button"
            onClick={handleRetryFailed}
            className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold flex items-center space-x-1 shadow-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retry Failed</span>
          </button>

          <button
            type="button"
            onClick={() => onExportCsv && onExportCsv(selectedIds)}
            className="px-3 py-1.5 rounded-xl btn-gradient-gold font-bold flex items-center space-x-1 shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            onClick={handleResetDatabase}
            className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold flex items-center space-x-1 shadow-sm"
          >
            <AlertOctagon className="w-3.5 h-3.5" />
            <span>Reset Database</span>
          </button>
        </div>
      </div>

      {/* Controls Bar: Search, Country Filter, Column Hide, Bulk Actions */}
      <div className="p-4 rounded-2xl glass-card flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search & Filters */}
        <form onSubmit={handleSearchSubmit} className="flex items-center space-x-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search business, email..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-medium focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>

          <select
            onChange={(e) => onCountryFilter && onCountryFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-medium outline-none"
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

          <select
            onChange={(e) => onStatusFilter && onStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-medium outline-none"
          >
            <option value="All Statuses">All Statuses</option>
            <option value="New">New</option>
            <option value="Verified">Verified</option>
            <option value="Contacted">Contacted</option>
            <option value="Failed">Failed</option>
          </select>

          <button
            type="button"
            onClick={onRefresh}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
            title="Refresh Leads"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </form>

        {/* Action Buttons & Column Menu */}
        <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
          {selectedIds.length > 0 && (
            <div className="flex items-center space-x-2 animate-fade-in">
              <button
                onClick={() => onBulkEmail && onBulkEmail(selectedIds)}
                className="px-3 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold flex items-center space-x-1 shadow-md shadow-brand-500/20"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Bulk Email ({selectedIds.length})</span>
              </button>

              <button
                onClick={() => onBulkDelete && onBulkDelete(selectedIds)}
                className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center space-x-1 shadow-md shadow-rose-500/20"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          )}

          {/* Column Selector Popover */}
          <div className="relative">
            <button
              onClick={() => setShowColMenu(!showColMenu)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center space-x-1"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Columns</span>
            </button>

            {showColMenu && (
              <div className="absolute right-0 mt-2 w-48 glass-dropdown rounded-2xl p-3 shadow-2xl z-40 space-y-2 text-xs">
                <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Toggle Columns</span>
                {Object.keys(visibleColumns).map(colKey => (
                  <label key={colKey} className="flex items-center space-x-2 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 p-1.5 rounded-lg">
                    <input
                      type="checkbox"
                      checked={visibleColumns[colKey]}
                      onChange={() => toggleColumn(colKey)}
                      className="rounded text-brand-600"
                    />
                    <span className="capitalize">{colKey.replace('_', ' ')}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Data Table */}
      <div className="rounded-3xl glass-card overflow-hidden border border-slate-200/80 dark:border-slate-800/80 shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            {/* Sticky Table Header */}
            <thead className="bg-slate-100/80 dark:bg-slate-900/80 sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800 uppercase font-bold text-slate-500 dark:text-slate-400">
              <tr>
                <th className="p-4 w-10 text-center">
                  <button onClick={toggleSelectAll}>
                    {selectedIds.length > 0 && selectedIds.length === leads.length ? (
                      <CheckSquare className="w-4 h-4 text-brand-500" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                </th>

                {visibleColumns.business_name && (
                  <th className="p-4 cursor-pointer hover:text-slate-900 dark:hover:text-white" onClick={() => onSort('business_name')}>
                    <div className="flex items-center gap-1">
                      Business Name <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                )}

                {visibleColumns.email && <th className="p-4">Email Contact</th>}
                {visibleColumns.phone && <th className="p-4">Phone</th>}
                {visibleColumns.country && <th className="p-4">Country / Location</th>}
                {visibleColumns.category && <th className="p-4">Category</th>}
                {visibleColumns.rating && <th className="p-4">Rating</th>}
                {visibleColumns.status && <th className="p-4">Status</th>}
                {visibleColumns.created_at && <th className="p-4">Date</th>}
                {visibleColumns.actions && <th className="p-4 text-right">Actions</th>}
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
              {loading ? (
                <tr>
                  <td colSpan={10} className="p-8 text-center text-slate-400">
                    Loading leads data database...
                  </td>
                </tr>
              ) : leads.length === 0 ? (
                <tr>
                  <td colSpan={10} className="p-8 text-center text-slate-400">
                    No leads found matching your criteria. Try launching a new search or click "Reset Database".
                  </td>
                </tr>
              ) : (
                leads.map((lead) => {
                  const isSelected = selectedIds.includes(lead.id);
                  return (
                    <tr 
                      key={lead.id} 
                      className={`hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors ${
                        isSelected ? 'bg-brand-500/5' : ''
                      }`}
                    >
                      <td className="p-4 text-center">
                        <button onClick={() => toggleSelect(lead.id)}>
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-brand-500" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-400" />
                          )}
                        </button>
                      </td>

                      {visibleColumns.business_name && (
                        <td className="p-4 font-bold text-slate-900 dark:text-white">
                          <div className="flex flex-col">
                            <span>{lead.business_name}</span>
                            {lead.website && (
                              <a
                                href={lead.website}
                                target="_blank"
                                rel="noreferrer"
                                className="text-[11px] font-normal text-brand-500 hover:underline flex items-center gap-1 mt-0.5"
                              >
                                <Globe className="w-3 h-3" /> {lead.website.replace('https://', '').replace('http://', '').replace('www.', '')}
                              </a>
                            )}
                          </div>
                        </td>
                      )}

                      {visibleColumns.email && (
                        <td className="p-4 font-medium text-slate-700 dark:text-slate-300">
                          {lead.email ? (
                            <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">{lead.email}</span>
                          ) : (
                            <span className="text-slate-400 italic">No email</span>
                          )}
                        </td>
                      )}

                      {visibleColumns.phone && (
                        <td className="p-4 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                          {lead.phone || '—'}
                        </td>
                      )}

                      {visibleColumns.country && (
                        <td className="p-4">
                          <div className="flex items-center space-x-1.5">
                            <span>{getCountryFlag(lead.country)}</span>
                            <span className="font-medium">{lead.country || 'Global'}</span>
                            {lead.city && <span className="text-slate-400 text-[10px]">({lead.city})</span>}
                          </div>
                        </td>
                      )}

                      {visibleColumns.category && (
                        <td className="p-4 text-slate-500 dark:text-slate-400 font-medium">
                          {lead.category || 'Exporter'}
                        </td>
                      )}

                      {visibleColumns.rating && (
                        <td className="p-4">
                          <div className="flex items-center text-amber-500 font-semibold gap-1">
                            <Star className="w-3.5 h-3.5 fill-amber-500" />
                            <span>{lead.rating || 4.5}</span>
                            <span className="text-slate-400 text-[10px]">({lead.reviews || 0})</span>
                          </div>
                        </td>
                      )}

                      {visibleColumns.status && (
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${getStatusBadgeColor(lead.status)}`}>
                            {lead.status || 'New'}
                          </span>
                        </td>
                      )}

                      {visibleColumns.created_at && (
                        <td className="p-4 text-slate-400 text-[11px]">
                          {formatDate(lead.created_at)}
                        </td>
                      )}

                      {visibleColumns.actions && (
                        <td className="p-4 text-right">
                          <button
                            onClick={() => onSelectLead && onSelectLead(lead)}
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-brand-500 transition-colors"
                            title="View Full Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer Pagination */}
        <div className="p-4 bg-slate-50/80 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-500 dark:text-slate-400">
            Showing Page <span className="font-bold text-slate-900 dark:text-white">{page}</span> of <span className="font-bold text-slate-900 dark:text-white">{pages}</span> ({total} Total Leads)
          </span>

          <div className="flex items-center space-x-2">
            <button
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              disabled={page >= pages}
              onClick={() => onPageChange(page + 1)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
