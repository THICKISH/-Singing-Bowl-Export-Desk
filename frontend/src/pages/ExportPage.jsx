import React from 'react';
import { ExportPanel } from '../components/export/ExportPanel';

export const ExportPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            CSV Export Desk
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Export filtered subsets of leads into ready-to-use CSV files for sales teams and CRMs.
          </p>
        </div>
      </div>

      <ExportPanel />
    </div>
  );
};
