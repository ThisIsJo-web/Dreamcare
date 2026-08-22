"use client";

import React from "react";
import { ContributionRecord } from "../../types";

interface ContributionLedgerProps {
  records: ContributionRecord[];
}

export const ContributionLedger: React.FC<ContributionLedgerProps> = ({ records }) => {
  return (
    <div className="bg-zinc-900/40 border border-zinc-800 rounded-3xl p-6 space-y-4">
      <div className="flex justify-between items-center pb-4 border-b border-zinc-800">
        <div>
          <h3 className="text-base font-bold text-white">Digital Contribution Ledger</h3>
          <p className="text-xs text-zinc-400">Complete historical record of monthly mutual aid dues paid</p>
        </div>

        <button
          onClick={() => alert("Simulated Passbook Ledger PDF Export Triggered!")}
          className="px-3.5 py-1.5 text-xs font-semibold text-sky-400 bg-sky-500/10 border border-sky-500/20 rounded-xl hover:bg-sky-500/20 transition-all flex items-center gap-1.5"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export Digital Passbook (PDF)
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-400 font-mono">
              <th className="pb-3 px-3 font-semibold">DATE</th>
              <th className="pb-3 px-3 font-semibold">TRANSACTION ID</th>
              <th className="pb-3 px-3 font-semibold">PAYMENT CHANNEL</th>
              <th className="pb-3 px-3 font-semibold">REFERENCE NO</th>
              <th className="pb-3 px-3 font-semibold text-right">AMOUNT</th>
              <th className="pb-3 px-3 font-semibold text-center">STATUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-850">
            {records.map((rec) => (
              <tr key={rec.id} className="hover:bg-zinc-850/50 transition-colors">
                <td className="py-3 px-3 font-mono text-zinc-300">{rec.date}</td>
                <td className="py-3 px-3 text-white font-bold">{rec.id}</td>
                <td className="py-3 px-3 text-zinc-300">{rec.channel}</td>
                <td className="py-3 px-3 font-mono text-sky-400">{rec.referenceNo}</td>
                <td className="py-3 px-3 text-right font-bold text-white">₱{rec.amount.toLocaleString()}</td>
                <td className="py-3 px-3 text-center">
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {rec.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ContributionLedger;
