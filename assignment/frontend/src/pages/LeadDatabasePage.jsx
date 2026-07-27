import React, { useState, useEffect } from 'react';
import { LeadTable } from '../components/leads/LeadTable';
import { LeadDetailModal } from '../components/leads/LeadDetailModal';
import toast from 'react-hot-toast';
import { api } from '../utils/api';

export const LeadDatabasePage = ({ onSelectLeadsForCampaign }) => {
  const [leadsData, setLeadsData] = useState({ leads: [], total: 0, page: 1, size: 10, pages: 1 });
  const [loading, setLoading] = useState(false);
  const [selectedLeadModal, setSelectedLeadModal] = useState(null);

  // Filter params
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('All Countries');
  const [status, setStatus] = useState('All Statuses');
  const [sortBy, setSortBy] = useState('id');
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
    fetchLeads();
  }, [page, search, country, status, sortBy, sortOrder]);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      let url = `/leads?page=${page}&size=10&sort_by=${sortBy}&sort_order=${sortOrder}`;
      if (search) url += `&search=${encodeURIComponent(search)}`;
      if (country !== 'All Countries') url += `&country=${encodeURIComponent(country)}`;
      if (status !== 'All Statuses') url += `&status=${encodeURIComponent(status)}`;

      const data = await api.get(url);
      setLeadsData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBulkDelete = async (ids) => {
    if (!window.confirm(`Are you sure you want to delete ${ids.length} leads?`)) return;
    try {
      await api.post('/leads/bulk', { lead_ids: ids, action: 'delete' });
      toast.success(`Deleted ${ids.length} leads successfully.`);
      fetchLeads();
    } catch (err) {
      console.error(err);
    }
  };

  const handleBulkEmail = (ids) => {
    if (onSelectLeadsForCampaign) {
      onSelectLeadsForCampaign(ids);
    }
    toast.success(`${ids.length} leads loaded into Email Campaign builder! Navigating to Campaign...`);
    window.location.href = '/campaigns';
  };

  const handleExportCsv = (ids) => {
    let url = '/api/v1/export/csv?';
    if (ids && ids.length > 0) url += `ids=${ids.join(',')}`;
    window.location.href = url;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Lead Database Hub
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Browse, filter, inspect, export, and initiate email outreach to collected leads.
          </p>
        </div>
      </div>

      <LeadTable
        leads={leadsData.leads}
        total={leadsData.total}
        page={leadsData.page}
        pages={leadsData.pages}
        loading={loading}
        onPageChange={(newPage) => setPage(newPage)}
        onSearchChange={(q) => { setSearch(q); setPage(1); }}
        onCountryFilter={(c) => { setCountry(c); setPage(1); }}
        onStatusFilter={(s) => { setStatus(s); setPage(1); }}
        onSort={(col) => {
          if (sortBy === col) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
          } else {
            setSortBy(col);
            setSortOrder('desc');
          }
        }}
        onSelectLead={(lead) => setSelectedLeadModal(lead)}
        onBulkDelete={handleBulkDelete}
        onBulkEmail={handleBulkEmail}
        onExportCsv={handleExportCsv}
        onRefresh={fetchLeads}
      />

      {/* Inspect Modal */}
      {selectedLeadModal && (
        <LeadDetailModal
          lead={selectedLeadModal}
          onClose={() => setSelectedLeadModal(null)}
          onSendEmail={(lead) => handleBulkEmail([lead.id])}
        />
      )}
    </div>
  );
};
