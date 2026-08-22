"use client";

import React, { useState } from "react";
import { EmergencyClaim, ClaimStatus } from "../../types";
import StatusBadge from "../common/StatusBadge";

interface ClaimsQueueTableProps {
  claims: EmergencyClaim[];
  onSelectClaim: (claim: EmergencyClaim) => void;
  onDisburseClaim: (claimId: string) => void;
}

export const ClaimsQueueTable: React.FC<ClaimsQueueTableProps> = ({
  claims,
  onSelectClaim,
  onDisburseClaim
}) => {
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredClaims = claims.filter((claim) => {
    const matchesStatus = filterStatus === "ALL" || claim.status.toUpperCase() === filterStatus;
    const matchesSearch =
      claim.memberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.bankName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-3xl p-6 space-y-5 backdrop-blur-xl">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">Emergency Claims Verification Queue</h3>
          <p className="text-xs text-zinc-400">Review member incident proof & trigger automated partner bank payouts</p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center space-x-1.5 bg-zinc-950 p-1 rounded-2xl border border-zinc-800 text-xs font-semibold overflow-x-auto max-w-full">
          {["ALL", "PENDING", "UNDER REVIEW", "APPROVED", "DISBURSED", "FLAGGED"].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl transition-all whitespace-nowrap ${
                filterStatus === st
                  ? "bg-zinc-800 text-white font-bold shadow-md"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search by member name, claim ID, or bank..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2.5 pl-10 bg-zinc-950 border border-zinc-800 rounded-2xl text-xs text-white placeholder-zinc-500 focus:border-sky-500 focus:outline-none"
        />
        <svg className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      {/* Claims Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-400 font-mono">
              <th className="pb-3 px-3 font-semibold">CLAIM ID</th>
              <th className="pb-3 px-3 font-semibold">MEMBER & TIER</th>
              <th className="pb-3 px-3 font-semibold">INCIDENT TYPE</th>
              <th className="pb-3 px-3 font-semibold">PARTNER BANK</th>
              <th className="pb-3 px-3 font-semibold text-right">AMOUNT REQUESTED</th>
              <th className="pb-3 px-3 font-semibold text-center">STATUS</th>
              <th className="pb-3 px-3 font-semibold text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-850">
            {filteredClaims.map((claim) => (
              <tr
                key={claim.id}
                onClick={() => onSelectClaim(claim)}
                className="hover:bg-zinc-850/60 cursor-pointer transition-colors group"
              >
                <td className="py-4 px-3 font-mono font-bold text-sky-400 group-hover:underline">{claim.id}</td>
                <td className="py-4 px-3">
                  <p className="font-bold text-white">{claim.memberName}</p>
                  <p className="text-[10px] text-zinc-400 font-mono">{claim.memberTier} Tier • {claim.memberId}</p>
                </td>
                <td className="py-4 px-3 text-zinc-300">{claim.incidentType}</td>
                <td className="py-4 px-3">
                  <p className="text-zinc-200 font-medium">{claim.bankName}</p>
                  <p className="text-[10px] text-zinc-500 font-mono">{claim.accountMasked}</p>
                </td>
                <td className="py-4 px-3 text-right font-extrabold text-white">
                  ₱{claim.amountRequested.toLocaleString()}
                </td>
                <td className="py-4 px-3 text-center">
                  <StatusBadge status={claim.status} />
                </td>
                <td className="py-4 px-3 text-right" onClick={(e) => e.stopPropagation()}>
                  {(claim.status === "Pending" || claim.status === "Under Review" || claim.status === "Approved") ? (
                    <button
                      onClick={() => onDisburseClaim(claim.id)}
                      className="px-3 py-1.5 text-[11px] font-bold text-zinc-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 rounded-xl shadow-md shadow-emerald-500/20 transition-all"
                    >
                      Disburse Payout
                    </button>
                  ) : claim.status === "Disbursed" ? (
                    <span className="text-[10px] font-mono text-emerald-400 font-bold">
                      ✓ Disbursed
                    </span>
                  ) : (
                    <button
                      onClick={() => onSelectClaim(claim)}
                      className="px-3 py-1.5 text-[11px] font-semibold text-zinc-300 hover:text-white bg-zinc-800 rounded-xl"
                    >
                      Inspect
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClaimsQueueTable;
