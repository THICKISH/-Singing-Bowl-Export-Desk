import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { SettingsForm } from '../components/settings/SettingsForm';

export const SettingsPage = () => {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'api';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            System Configurations & API Desk
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage provider secrets, SMTP connections, daily limits, and database options.
          </p>
        </div>
      </div>

      <SettingsForm initialTab={initialTab} />
    </div>
  );
};
