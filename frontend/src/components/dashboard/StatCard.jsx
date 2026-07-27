import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

export const StatCard = ({ title, value, icon: Icon, color = 'brand', change, sparklineData = [] }) => {
  const gradientStyles = {
    brand: 'from-blue-600/10 via-indigo-600/5 to-transparent border-blue-500/20 text-blue-500',
    gold: 'from-amber-500/10 via-yellow-500/5 to-transparent border-amber-500/20 text-amber-500',
    emerald: 'from-emerald-500/10 via-teal-500/5 to-transparent border-emerald-500/20 text-emerald-500',
    rose: 'from-rose-500/10 via-pink-500/5 to-transparent border-rose-500/20 text-rose-500',
    purple: 'from-purple-500/10 via-violet-500/5 to-transparent border-purple-500/20 text-purple-500',
  };

  const iconBgStyles = {
    brand: 'bg-blue-500/10 text-blue-500 border border-blue-500/20',
    gold: 'bg-amber-500/10 text-amber-500 border border-amber-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20',
    rose: 'bg-rose-500/10 text-rose-500 border border-rose-500/20',
    purple: 'bg-purple-500/10 text-purple-500 border border-purple-500/20',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3 }}
      className={`relative p-5 rounded-2xl glass-card bg-gradient-to-br ${gradientStyles[color] || gradientStyles.brand}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wide uppercase">
          {title}
        </span>
        <div className={`p-2.5 rounded-xl ${iconBgStyles[color] || iconBgStyles.brand}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="mt-3 flex items-baseline justify-between">
        <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {value}
        </h3>

        {change && (
          <div className={`flex items-center text-xs font-semibold px-2 py-0.5 rounded-full ${
            change.startsWith('+') 
              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
              : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
          }`}>
            {change.startsWith('+') ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
            {change}
          </div>
        )}
      </div>

      {/* Mini SVG Sparkline */}
      <div className="mt-3 pt-2 border-t border-slate-200/40 dark:border-slate-800/40 flex items-center justify-between">
        <span className="text-[11px] text-slate-400">vs last 30 days</span>
        <svg className="w-16 h-5 overflow-visible opacity-75" viewBox="0 0 60 20">
          <path
            d="M 0,15 Q 15,5 30,12 T 60,3"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            className={gradientStyles[color].split(' ').pop()}
          />
        </svg>
      </div>
    </motion.div>
  );
};
