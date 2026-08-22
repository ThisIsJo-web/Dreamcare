"use client";

import React from "react";
import { AdminMetrics } from "../../types";

interface AdminMetricsBarProps {
  metrics: AdminMetrics;
}

export const AdminMetricsBar: React.FC<AdminMetricsBarProps> = ({ metrics }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      
      <div className="p-5 bg-zinc-900/60 border border-zinc-800 rounded-3xl backdrop-blur-xl">
        <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Total Active Members</p>
        <p className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{metrics.totalActiveMembers.toLocaleString()}</p>
        <p className="text-[10px] text-emerald-400 mt-1 font-mono">↑ 12% growth vs last mo</p>
      </div>

      <div className="p-5 bg-zinc-900/60 border border-zinc-800 rounded-3xl backdrop-blur-xl">
        <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Monthly Pool Inflows</p>
        <p className="text-2xl sm:text-3xl font-extrabold text-sky-400 mt-1">₱{metrics.monthlyInflows.toLocaleString()}</p>
        <p className="text-[10px] text-zinc-400 mt-1 font-mono">Auto-Debit Collection</p>
      </div>

      <div className="p-5 bg-zinc-900/60 border border-zinc-800 rounded-3xl backdrop-blur-xl">
        <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Pending Claims Queue</p>
        <p className="text-2xl sm:text-3xl font-extrabold text-amber-400 mt-1">{metrics.pendingEmergencyClaims}</p>
        <p className="text-[10px] text-amber-400/90 mt-1 font-mono font-semibold">Requires Verification</p>
      </div>

      <div className="p-5 bg-zinc-900/60 border border-zinc-800 rounded-3xl backdrop-blur-xl">
        <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Total Disbursed YTD</p>
        <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mt-1">₱{(metrics.totalDisbursedYTD / 1000000).toFixed(2)}M</p>
        <p className="text-[10px] text-zinc-400 mt-1 font-mono">Via Partner Bank Switch</p>
      </div>

      <div className="p-5 bg-zinc-900/60 border border-zinc-800 rounded-3xl backdrop-blur-xl">
        <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Solvency Reserve Ratio</p>
        <p className="text-2xl sm:text-3xl font-extrabold text-indigo-400 mt-1">{metrics.poolHealthIndex}%</p>
        <p className="text-[10px] text-emerald-400 mt-1 font-mono">100% Fully Collateralized</p>
      </div>

    </div>
  );
};

export default AdminMetricsBar;
