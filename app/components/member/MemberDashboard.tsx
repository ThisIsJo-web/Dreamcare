"use client";

import React, { useState, useEffect } from "react";
import { MemberKYC, ContributionRecord, EmergencyClaim } from "../../types";
import { mockService } from "../../mock/mockService";
import StatusBadge from "@/app/components/common/StatusBadge";
import DigitalIdCard from "@/app/components/onboarding/DigitalIdCard";
import ContributionLedger from "@/app/components/member/ContributionLedger";
import ClaimStatusTimeline from "@/app/components/member/ClaimStatusTimeline";

interface MemberDashboardProps {
  onOpenClaimModal: () => void;
}

export const MemberDashboard: React.FC<MemberDashboardProps> = ({ onOpenClaimModal }) => {
  const [member, setMember] = useState<MemberKYC>(mockService.getMember());
  const [contributions, setContributions] = useState<ContributionRecord[]>(mockService.getContributions());
  const [claims, setClaims] = useState<EmergencyClaim[]>(mockService.getMemberClaims());
  const [activeTab, setActiveTab] = useState<"passbook" | "ledger" | "claims">("passbook");

  useEffect(() => {
    const unsubscribe = mockService.subscribe(() => {
      setMember(mockService.getMember());
      setContributions(mockService.getContributions());
      setClaims(mockService.getMemberClaims());
    });
    return unsubscribe;
  }, []);

  const activeClaim = claims.length > 0 ? claims[0] : null;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in-up">
      
      {/* Top Banner: Member Profile & Status */}
      <div className="bg-zinc-900/60 border border-zinc-800 rounded-3xl p-6 sm:p-8 backdrop-blur-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center text-white font-extrabold text-xl shadow-lg shadow-sky-500/20">
            {member.fullName.charAt(0)}
          </div>
          <div>
            <div className="flex items-center space-x-3">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">{member.fullName}</h2>
              <StatusBadge status={member.status} />
            </div>
            <p className="text-xs text-zinc-400 mt-1 font-mono">
              Member ID: <span className="text-sky-400 font-semibold">{member.id}</span> • Tier: <span className="text-zinc-200">{member.tier} Plan</span>
            </p>
          </div>
        </div>

        {/* Emergency Action */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <button
            onClick={onOpenClaimModal}
            className="flex-1 lg:flex-initial px-5 py-3 text-xs font-bold text-white bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-400 hover:to-red-500 rounded-xl shadow-lg shadow-rose-500/20 transition-all flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            File Emergency Claim
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl">
          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Total Contributions Paid</p>
          <p className="text-2xl font-extrabold text-white mt-1">₱{member.totalContributions.toLocaleString()}</p>
          <p className="text-[10px] text-emerald-400 mt-1 font-mono font-semibold">✓ Account in Good Standing</p>
        </div>

        <div className="p-5 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl">
          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Available Claim Allowance</p>
          <p className="text-2xl font-extrabold text-emerald-400 mt-1">₱{member.availableAllowance.toLocaleString()}</p>
          <p className="text-[10px] text-zinc-400 mt-1 font-mono">Tier Cap: {member.tier}</p>
        </div>

        <div className="p-5 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl">
          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Next Dues Date</p>
          <p className="text-2xl font-extrabold text-sky-400 mt-1">Sep 01, 2026</p>
          <p className="text-[10px] text-zinc-400 mt-1 font-mono">Auto-Debit: {member.partnerBank}</p>
        </div>

        <div className="p-5 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl">
          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Active Claims in Queue</p>
          <p className="text-2xl font-extrabold text-indigo-400 mt-1">{claims.length}</p>
          <p className="text-[10px] text-zinc-400 mt-1 font-mono">
            {activeClaim ? `Latest: ${activeClaim.status}` : "No Active Claims"}
          </p>
        </div>

      </div>

      {/* Active Claim Timeline Highlight (if present) */}
      {activeClaim && (
        <div className="bg-zinc-900/80 border border-zinc-800 rounded-3xl p-6 space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-zinc-800">
            <div>
              <span className="text-[10px] font-mono text-sky-400 font-bold uppercase tracking-widest block">
                Real-Time Claim Status Tracker
              </span>
              <h3 className="text-lg font-bold text-white tracking-tight mt-0.5">
                Claim {activeClaim.id} — {activeClaim.incidentType}
              </h3>
            </div>
            <StatusBadge status={activeClaim.status} />
          </div>

          <ClaimStatusTimeline claim={activeClaim} />
        </div>
      )}

      {/* Tab Controls */}
      <div className="flex border-b border-zinc-800 space-x-6 text-sm font-semibold">
        <button
          onClick={() => setActiveTab("passbook")}
          className={`pb-3 transition-all ${
            activeTab === "passbook"
              ? "text-sky-400 border-b-2 border-sky-400 font-bold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          Digital Passbook & Card
        </button>

        <button
          onClick={() => setActiveTab("ledger")}
          className={`pb-3 transition-all ${
            activeTab === "ledger"
              ? "text-sky-400 border-b-2 border-sky-400 font-bold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          Contribution Ledger
        </button>

        <button
          onClick={() => setActiveTab("claims")}
          className={`pb-3 transition-all ${
            activeTab === "claims"
              ? "text-sky-400 border-b-2 border-sky-400 font-bold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          Claim History ({claims.length})
        </button>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === "passbook" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              <DigitalIdCard member={member} />
            </div>

            <div className="lg:col-span-6 bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-3xl space-y-4">
              <h3 className="text-base font-bold text-white">Member Beneficiary & Bank Details</h3>
              
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-2 border-b border-zinc-850">
                  <span className="text-zinc-400">Primary Beneficiary</span>
                  <span className="text-white font-bold">{member.beneficiaryName} ({member.beneficiaryRelation})</span>
                </div>
                <div className="flex justify-between py-2 border-b border-zinc-850">
                  <span className="text-zinc-400">Linked Bank Account</span>
                  <span className="text-white font-bold">{member.partnerBank}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-zinc-850">
                  <span className="text-zinc-400">Account Number</span>
                  <span className="text-sky-400 font-mono font-bold">{member.bankAccountNumber}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-zinc-850">
                  <span className="text-zinc-400">Government ID Verified</span>
                  <span className="text-emerald-400 font-bold">{member.idType}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "ledger" && <ContributionLedger records={contributions} />}

        {activeTab === "claims" && (
          <div className="space-y-4">
            {claims.map((claim) => (
              <div key={claim.id} className="p-5 bg-zinc-900/40 border border-zinc-800 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-extrabold text-white">{claim.id}</span>
                    <StatusBadge status={claim.status} />
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">{claim.incidentType} • Submitted on {new Date(claim.submittedAt).toLocaleDateString()}</p>
                  <p className="text-xs text-zinc-300 mt-1 font-light">{claim.description}</p>
                </div>
                <div className="text-left sm:text-right shrink-0">
                  <p className="text-sm font-extrabold text-white">₱{claim.amountRequested.toLocaleString()}</p>
                  <p className="text-[10px] text-sky-400 font-mono mt-0.5">{claim.bankName}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default MemberDashboard;
