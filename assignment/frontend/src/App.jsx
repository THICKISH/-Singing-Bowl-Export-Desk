import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardPage } from './pages/DashboardPage';
import { LeadSearchPage } from './pages/LeadSearchPage';
import { LeadDatabasePage } from './pages/LeadDatabasePage';
import { CampaignPage } from './pages/CampaignPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ExportPage } from './pages/ExportPage';
import { SettingsPage } from './pages/SettingsPage';
import { LogsPage } from './pages/LogsPage';
import { HelpPage } from './pages/HelpPage';

export default function App() {
  const [selectedLeadIdsForCampaign, setSelectedLeadIdsForCampaign] = useState([]);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-darkbg-950 text-slate-900 dark:text-slate-100 font-sans">
      <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
      
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <Header />

        {/* Dynamic Page Content Viewport */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/search" element={<LeadSearchPage />} />
            <Route 
              path="/leads" 
              element={
                <LeadDatabasePage 
                  onSelectLeadsForCampaign={(ids) => setSelectedLeadIdsForCampaign(ids)} 
                />
              } 
            />
            <Route 
              path="/campaigns" 
              element={<CampaignPage selectedLeadIds={selectedLeadIdsForCampaign} />} 
            />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/export" element={<ExportPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/logs" element={<LogsPage />} />
            <Route path="/help" element={<HelpPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
