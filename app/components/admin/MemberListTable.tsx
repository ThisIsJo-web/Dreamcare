"use client";

import React, { useState } from "react";
import { MemberKYC } from "../../types";
import StatusBadge from "../common/StatusBadge";

interface MemberListTableProps {
  members: MemberKYC[];
  onApproveKYC: (memberId: string) => void;
  onRejectKYC: (memberId: string, reason: string) => void;
}

export const MemberListTable: React.FC<MemberListTableProps> = ({
  members,
  onApproveKYC,
  onRejectKYC
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterTab, setFilterTab] = useState<"all" | "pending" | "overdue" | "good">("all");
  const [selectedMember, setSelectedMember] = useState<MemberKYC | null>(null);

  const pendingCount = members.filter((m) => m.kycVerificationStatus === "Pending Approval").length;
  const overdueCount = members.filter((m) => m.duesStatus === "Overdue" || m.status === "Grace Period").length;

  const filteredMembers = members.filter((member) => {
    // Search query match
    const matchesSearch =
      member.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.partnerBank.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;

    if (filterTab === "pending") return member.kycVerificationStatus === "Pending Approval";
    if (filterTab === "overdue") return member.duesStatus === "Overdue" || member.status === "Grace Period";
    if (filterTab === "good") return member.duesStatus === "Up to Date" && member.status === "Good Standing";
    return true;
  });

  const getCreditBadge = (score?: number) => {
    const s = score || 700;
    if (s >= 800) {
      return (
        <span className="px-2.5 py-1 text-xs font-mono font-bold rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          {s} • Prime A+
        </span>
      );
    } else if (s >= 700) {
      return (
        <span className="px-2.5 py-1 text-xs font-mono font-bold rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
          {s} • Good
        </span>
      );
    } else {
      return (
        <span className="px-2.5 py-1 text-xs font-mono font-bold rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
          {s} • Fair Risk
        </span>
      );
    }
  };

  const getDuesBadge = (status?: string) => {
    switch (status) {
      case "Up to Date":
        return <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Up to Date</span>;
      case "Due Soon":
        return <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">Due Soon</span>;
      case "Overdue":
        return <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-rose-500/10 text-rose-400 border border-rose-500/20">Overdue</span>;
      default:
        return <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-zinc-800 text-zinc-400">Normal</span>;
    }
  };

  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-3xl p-6 space-y-6 shadow-xl">
      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {/* Filter Tabs */}
        <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 p-1.5 rounded-2xl text-xs font-semibold overflow-x-auto max-w-full">
          <button
            onClick={() => setFilterTab("all")}
            className={`px-3.5 py-1.5 rounded-xl transition-all ${
              filterTab === "all" ? "bg-zinc-800 text-white shadow-md" : "text-zinc-400 hover:text-white"
            }`}
          >
            All Members ({members.length})
          </button>

          <button
            onClick={() => setFilterTab("pending")}
            className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
              filterTab === "pending"
                ? "bg-purple-600 text-white shadow-md"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <span>Pending KYC Approval</span>
            {pendingCount > 0 && (
              <span className="px-1.5 py-0.2 bg-amber-400 text-zinc-950 font-extrabold text-[10px] rounded-full">
                {pendingCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setFilterTab("overdue")}
            className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
              filterTab === "overdue" ? "bg-rose-600/80 text-white shadow-md" : "text-zinc-400 hover:text-white"
            }`}
          >
            <span>Dues Warning</span>
            {overdueCount > 0 && (
              <span className="px-1.5 py-0.2 bg-rose-500 text-white font-extrabold text-[10px] rounded-full">
                {overdueCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setFilterTab("good")}
            className={`px-3.5 py-1.5 rounded-xl transition-all ${
              filterTab === "good" ? "bg-emerald-600/80 text-white shadow-md" : "text-zinc-400 hover:text-white"
            }`}
          >
            In Good Standing
          </button>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <input
            type="text"
            placeholder="Search member, ID, or bank..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500 transition-all"
          />
          <svg
            className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Members Directory Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-400 font-mono">
              <th className="pb-3 px-3 font-semibold">MEMBER / ID</th>
              <th className="pb-3 px-3 font-semibold">TIER & STATUS</th>
              <th className="pb-3 px-3 font-semibold">DUES & ADVANCE</th>
              <th className="pb-3 px-3 font-semibold">CREDIT SCORE</th>
              <th className="pb-3 px-3 font-semibold">LINKED BANK</th>
              <th className="pb-3 px-3 font-semibold text-right">ADMIN ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-850">
            {filteredMembers.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-zinc-500 italic">
                  No member records found matching filter criteria.
                </td>
              </tr>
            ) : (
              filteredMembers.map((m) => (
                <tr key={m.id} className="hover:bg-zinc-850/50 transition-colors">
                  {/* Member / ID */}
                  <td className="py-3.5 px-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500/20 to-sky-500/20 border border-purple-500/30 flex items-center justify-center font-bold text-white text-xs shrink-0">
                        {m.fullName.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-white flex items-center gap-1.5">
                          {m.fullName}
                          {m.kycVerificationStatus === "Pending Approval" && (
                            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                          )}
                        </div>
                        <span className="text-[10px] font-mono text-zinc-400">{m.id} • Joined {m.joinedDate}</span>
                      </div>
                    </div>
                  </td>

                  {/* Tier & Status */}
                  <td className="py-3.5 px-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md font-mono ${
                          m.tier === "Gold" ? "bg-amber-500/20 text-amber-300 border border-amber-500/30" :
                          m.tier === "Silver" ? "bg-sky-500/20 text-sky-300 border border-sky-500/30" :
                          "bg-zinc-800 text-zinc-300"
                        }`}>
                          {m.tier}
                        </span>
                        <StatusBadge status={m.status} />
                      </div>
                    </div>
                  </td>

                  {/* Dues & Advance */}
                  <td className="py-3.5 px-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {getDuesBadge(m.duesStatus)}
                        {m.advancedPayments && m.advancedPayments > 0 ? (
                          <span className="text-[10px] font-mono text-emerald-400 font-semibold bg-emerald-500/10 px-1.5 py-0.5 rounded">
                            +₱{m.advancedPayments.toLocaleString()} Prepaid
                          </span>
                        ) : null}
                      </div>
                      <p className="text-[10px] text-zinc-400 font-mono">
                        Total Paid: ₱{m.totalContributions.toLocaleString()}
                      </p>
                    </div>
                  </td>

                  {/* Credit Score */}
                  <td className="py-3.5 px-3">
                    {getCreditBadge(m.creditScore)}
                  </td>

                  {/* Linked Bank */}
                  <td className="py-3.5 px-3">
                    <div className="font-semibold text-zinc-200">{m.partnerBank}</div>
                    <div className="text-[10px] font-mono text-zinc-400">{m.bankAccountNumber}</div>
                  </td>

                  {/* Admin Action */}
                  <td className="py-3.5 px-3 text-right">
                    {m.kycVerificationStatus === "Pending Approval" ? (
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onApproveKYC(m.id)}
                          className="px-3 py-1.5 text-xs font-bold text-zinc-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 rounded-xl shadow-md shadow-emerald-500/20 transition-all active:scale-95"
                        >
                          Approve KYC
                        </button>
                        <button
                          onClick={() => onRejectKYC(m.id, "Incomplete government ID proof provided")}
                          className="px-2.5 py-1.5 text-xs font-semibold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 rounded-xl transition-all"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setSelectedMember(m)}
                        className="px-3 py-1.5 text-xs font-medium text-zinc-300 bg-zinc-800 hover:bg-zinc-750 border border-zinc-700/60 rounded-xl transition-all"
                      >
                        Inspect Details
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Member Details Drawer Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex justify-between items-start border-b border-zinc-800 pb-4">
              <div>
                <span className="text-[10px] font-mono text-purple-400 font-bold uppercase tracking-wider">
                  Member Profile Audit
                </span>
                <h3 className="text-xl font-bold text-white">{selectedMember.fullName}</h3>
                <p className="text-xs text-zinc-400 font-mono">{selectedMember.id} • {selectedMember.email}</p>
              </div>
              <button
                onClick={() => setSelectedMember(null)}
                className="text-zinc-400 hover:text-white p-1 rounded-full hover:bg-zinc-800 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4 p-4 bg-zinc-950 border border-zinc-850 rounded-2xl">
                <div>
                  <span className="text-zinc-500 font-semibold block">KYC Government ID</span>
                  <span className="text-white font-bold">{selectedMember.idType}</span>
                  <p className="font-mono text-[10px] text-zinc-400 mt-0.5">{selectedMember.idNumber}</p>
                </div>
                <div>
                  <span className="text-zinc-500 font-semibold block">Credit & Risk Index</span>
                  {getCreditBadge(selectedMember.creditScore)}
                </div>
                <div>
                  <span className="text-zinc-500 font-semibold block">Nominated Beneficiary</span>
                  <span className="text-white font-bold">{selectedMember.beneficiaryName}</span>
                  <p className="text-[10px] text-zinc-400 mt-0.5">{selectedMember.beneficiaryRelation}</p>
                </div>
                <div>
                  <span className="text-zinc-500 font-semibold block">Linked Bank Payout</span>
                  <span className="text-sky-400 font-bold">{selectedMember.partnerBank}</span>
                  <p className="font-mono text-[10px] text-zinc-400 mt-0.5">{selectedMember.bankAccountNumber}</p>
                </div>
              </div>

              <div className="p-4 bg-zinc-950 border border-zinc-850 rounded-2xl space-y-2">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Total Lifetime Contributions:</span>
                  <span className="text-white font-bold font-mono">₱{selectedMember.totalContributions.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Advanced Dues Prepaid:</span>
                  <span className="text-emerald-400 font-bold font-mono">₱{(selectedMember.advancedPayments || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Available Claim Cap:</span>
                  <span className="text-indigo-400 font-bold font-mono">₱{selectedMember.availableAllowance.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setSelectedMember(null)}
                className="w-full py-2.5 text-xs font-bold text-white bg-zinc-800 hover:bg-zinc-700 rounded-xl transition-all"
              >
                Close Audit Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MemberListTable;
