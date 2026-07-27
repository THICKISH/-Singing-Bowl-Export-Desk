import React, { useEffect, useState } from 'react';
import { AnalyticsCharts } from '../components/analytics/AnalyticsCharts';
import { api } from '../utils/api';

export const AnalyticsPage = () => {
  const [analyticsData, setAnalyticsData] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const data = await api.get('/analytics');
      setAnalyticsData(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Analytics & Insights Center
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Visual graphs, country geographic distributions, category breakdowns, and email delivery rates.
          </p>
        </div>
      </div>

      <AnalyticsCharts analyticsData={analyticsData} />
    </div>
  );
};
