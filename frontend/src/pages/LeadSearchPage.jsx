import React, { useState } from 'react';
import { SearchForm } from '../components/search/SearchForm';
import { SearchProgress } from '../components/search/SearchProgress';

export const LeadSearchPage = () => {
  const [activeTaskId, setActiveTaskId] = useState(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Lead Generation Search Desk
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Search worldwide businesses, extract emails, phone numbers, and social media channels automatically.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Form */}
        <SearchForm onSearchStarted={(taskId) => setActiveTaskId(taskId)} />

        {/* Right Live Stream Progress */}
        {activeTaskId ? (
          <SearchProgress taskId={activeTaskId} />
        ) : (
          <div className="p-8 rounded-3xl glass-card text-center flex flex-col items-center justify-center space-y-3 min-h-[400px]">
            <div className="w-16 h-16 rounded-3xl bg-brand-500/10 text-brand-500 border border-brand-500/20 flex items-center justify-center text-2xl font-extrabold">
              🌐
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Crawler Ready for Dispatch
            </h3>
            <p className="text-xs text-slate-400 max-w-sm">
              Fill in your target keywords and select countries on the left panel to trigger the web search and contact extractor.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
