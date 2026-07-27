import React, { useEffect, useState } from 'react';
import { 
  Globe, CheckCircle2, XCircle, Clock, Terminal, Loader2, Pause, Play, RotateCcw, StopCircle 
} from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../utils/api';

export const SearchProgress = ({ taskId }) => {
  const [taskStatus, setTaskStatus] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isCancelled, setIsCancelled] = useState(false);

  useEffect(() => {
    if (!taskId || isCancelled) return;

    const interval = setInterval(async () => {
      if (isPaused) return;
      try {
        const data = await api.get(`/search/status/${taskId}`);
        setTaskStatus(data);
        if (data.status === 'completed' || data.status === 'failed') {
          clearInterval(interval);
        }
      } catch (err) {
        console.error(err);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [taskId, isPaused, isCancelled]);

  const handleCancelTask = () => {
    setIsCancelled(true);
    if (taskStatus) {
      setTaskStatus(prev => ({ ...prev, status: 'cancelled', current_url: 'Task cancelled by user.' }));
    }
    toast.error('Search task cancelled.');
  };

  if (!taskStatus) {
    return (
      <div className="p-8 text-center glass-card rounded-3xl">
        <Loader2 className="w-8 h-8 text-brand-500 animate-spin mx-auto mb-2" />
        <p className="text-sm font-medium text-slate-500">Initializing extraction task...</p>
      </div>
    );
  }

  const isFinished = taskStatus.status === 'completed' || taskStatus.status === 'failed' || isCancelled;

  return (
    <div className="p-6 rounded-3xl glass-card space-y-5">
      {/* Header Info & Task Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-brand-500/10 text-brand-500 border border-brand-500/20">
            {isFinished ? <CheckCircle2 className="w-6 h-6 text-emerald-500" /> : <Loader2 className="w-6 h-6 animate-spin text-brand-500" />}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                Crawler Task #{taskStatus.task_id}
              </h3>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                isFinished 
                  ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
                  : 'bg-brand-500/10 text-brand-500 border border-brand-500/20'
              }`}>
                {isCancelled ? 'Cancelled' : taskStatus.status}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5 truncate max-w-md">
              Target: <span className="font-mono text-slate-300">{taskStatus.current_url || 'Extracting index...'}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {!isFinished && (
            <>
              <button
                type="button"
                onClick={() => setIsPaused(!isPaused)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-1"
              >
                {isPaused ? <Play className="w-4 h-4 text-emerald-500" /> : <Pause className="w-4 h-4 text-amber-500" />}
                <span>{isPaused ? 'Resume' : 'Pause'}</span>
              </button>

              <button
                type="button"
                onClick={handleCancelTask}
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold flex items-center space-x-1 shadow-sm"
              >
                <StopCircle className="w-4 h-4" />
                <span>Cancel</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Animated Progress Bar */}
      <div>
        <div className="flex justify-between text-xs font-bold mb-1.5">
          <span className="text-slate-500 dark:text-slate-400">Scraping Progress</span>
          <span className="text-brand-500">{taskStatus.progress}%</span>
        </div>
        <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden p-0.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 via-indigo-500 to-emerald-500 transition-all duration-500 ease-out shadow-glow-brand"
            style={{ width: `${taskStatus.progress}%` }}
          />
        </div>
      </div>

      {/* Realtime Counter Badges */}
      <div className="grid grid-cols-4 gap-3 text-center">
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] font-bold uppercase text-slate-400">Targets</span>
          <p className="text-lg font-extrabold text-slate-900 dark:text-white">{taskStatus.found_leads_count}</p>
        </div>

        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
          <span className="text-[10px] font-bold uppercase">Success</span>
          <p className="text-lg font-extrabold">{taskStatus.success_count}</p>
        </div>

        <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400">
          <span className="text-[10px] font-bold uppercase">Failed</span>
          <p className="text-lg font-extrabold">{taskStatus.failure_count}</p>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
          <span className="text-[10px] font-bold uppercase text-slate-400">Elapsed</span>
          <p className="text-lg font-extrabold text-slate-900 dark:text-white">{taskStatus.elapsed_seconds}s</p>
        </div>
      </div>

      {/* Live Activity Terminal View */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Terminal className="w-4 h-4 text-brand-500" /> Realtime Crawler Stream Logs
          </span>
          <span className="text-[10px] text-slate-500">{taskStatus.logs?.length || 0} events</span>
        </div>
        <div className="h-44 rounded-2xl bg-slate-950 p-4 overflow-y-auto font-mono text-xs text-slate-300 space-y-1.5 border border-slate-800 shadow-inner">
          {taskStatus.logs && taskStatus.logs.length > 0 ? (
            taskStatus.logs.map((log, index) => (
              <div key={index} className="flex items-start space-x-2">
                <span className="text-brand-400 select-none">&gt;</span>
                <span className={log.includes('✓') ? 'text-emerald-400' : log.includes('✗') ? 'text-rose-400' : 'text-slate-300'}>
                  {log}
                </span>
              </div>
            ))
          ) : (
            <p className="text-slate-600">Waiting for stream logs...</p>
          )}
        </div>
      </div>
    </div>
  );
};
