import React, { useEffect, useState } from 'react';
import { Terminal, RefreshCw, AlertCircle, CheckCircle, Info, Filter } from 'lucide-react';
import { api } from '../utils/api';

export const LogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterModule, setFilterModule] = useState('All');

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const data = await api.get('/logs?limit=100');
      setLogs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredLogs = filterModule === 'All' ? logs : logs.filter(l => l.module === filterModule);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            System & Activity Logs
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Realtime audit log trail of lead scrapers, email dispatchers, database mutations, and API requests.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <select
            value={filterModule}
            onChange={(e) => setFilterModule(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold outline-none"
          >
            <option value="All">All Modules</option>
            <option value="Scraper">Scraper</option>
            <option value="Email">Email</option>
            <option value="Database">Database</option>
            <option value="System">System</option>
          </select>

          <button
            onClick={fetchLogs}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold flex items-center space-x-1"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <div className="p-6 rounded-3xl glass-card space-y-4">
        <div className="h-[500px] rounded-2xl bg-slate-950 p-4 overflow-y-auto font-mono text-xs text-slate-300 space-y-2 border border-slate-800 shadow-inner">
          {loading ? (
            <p className="text-slate-500">Loading audit logs...</p>
          ) : filteredLogs.length === 0 ? (
            <p className="text-slate-500">No log entries recorded yet.</p>
          ) : (
            filteredLogs.map((log) => {
              const isError = log.level === 'ERROR';
              const isSuccess = log.level === 'SUCCESS';
              const isWarn = log.level === 'WARNING';
              return (
                <div key={log.id} className="flex items-start space-x-3 py-1 border-b border-slate-900/60">
                  <span className="text-slate-500 select-none text-[10px] whitespace-nowrap">{log.timestamp}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    isError ? 'bg-rose-500/20 text-rose-400' :
                    isSuccess ? 'bg-emerald-500/20 text-emerald-400' :
                    isWarn ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    [{log.module}] {log.level}
                  </span>
                  <span className={`flex-1 ${isError ? 'text-rose-400' : isSuccess ? 'text-emerald-300' : 'text-slate-300'}`}>
                    {log.message}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
