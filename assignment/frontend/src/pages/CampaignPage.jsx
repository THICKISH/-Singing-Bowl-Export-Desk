import React from 'react';
import { CampaignBuilder } from '../components/email/CampaignBuilder';

export const CampaignPage = ({ selectedLeadIds = [] }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Email Campaign Studio
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Build HTML template outreach messages and execute batch dispatches to target export clients.
          </p>
        </div>
      </div>

      <CampaignBuilder selectedLeadIds={selectedLeadIds} />
    </div>
  );
};
