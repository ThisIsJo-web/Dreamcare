"use client";

import React, { useState, useEffect } from "react";
import { EmergencyClaim, DisbursementTransaction, AdminMetrics, MemberKYC } from "../../types";
import { mockService } from "../../mock/mockService";
import AdminMetricsBar from "./AdminMetricsBar";
import ClaimsQueueTable from "./ClaimsQueueTable";
import ClaimDetailDrawer from "./ClaimDetailDrawer";
import TransactionAuditLog from "./TransactionAuditLog";
import MemberListTable from "./MemberListTable";

interface AdminPortalProps {
  onNotifyToast: (title: string, message: string, type: "success" | "info" | "warning" | "error") => void;
  onLockAdmin?: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ onNotifyToast, onLockAdmin }) => {
  const [metrics, setMetrics] = useState<AdminMetrics>(mockService.getAdminMetrics());
  const [claims, setClaims] = useState<EmergencyClaim[]>(mockService.getClaims());
  const [members, setMembers] = useState<MemberKYC[]>(mockService.getMemberList());
  const [transactions, setTransactions] = useState<DisbursementTransaction[]>(mockService.getTransactions());
  const [selectedClaim, setSelectedClaim] = useState<EmergencyClaim | null>(null);

  // Sub tab: "members" | "claims"
  const [activeAdminTab, setActiveAdminTab] = useState<"members" | "claims">("members");

  useEffect(() => {
    const unsubscribe = mockService.subscribe(() => {
      setMetrics(mockService.getAdminMetrics());
      setClaims(mockService.getClaims());
      setMembers(mockService.getMemberList());
      setTransactions(mockService.getTransactions());
    });
    return unsubscribe;
  }, []);

  const handleApproveAndDisburse = (claimId: string) => {
    const result = mockService.disburseClaimToBank(claimId);
    if (result) {
      onNotifyToast(
        "⚡ Automated Bank Disbursement Triggered!",
        `Disbursed ₱${result.transaction.amount.toLocaleString()} to ${result.claim.bankName} (${result.claim.accountMasked}). Ref: ${result.transaction.referenceNo}`,
        "success"
      );
      if (selectedClaim && selectedClaim.id === claimId) {
        setSelectedClaim(result.claim);
      }
    }
  };

  const handleFlagClaim = (claimId: string, reason: string) => {
    mockService.updateClaimStatus(claimId, "Flagged", { flagReason: reason });
    onNotifyToast("⚠️ Claim Flagged", `Claim ${claimId} flagged for audit: ${reason}`, "warning");
  };

  const handleRejectClaim = (claimId: string, reason: string) => {
    mockService.updateClaimStatus(claimId, "Rejected", { rejectionReason: reason });
    onNotifyToast("Claim Rejected", `Claim ${claimId} has been rejected.`, "error");
  };

  const handleApproveKYC = (memberId: string) => {
    const mem = mockService.approveMemberKYC(memberId);
    if (mem) {
      onNotifyToast(
        "✅ KYC Onboarding Approved!",
        `Member ${mem.fullName} (${mem.id}) has been approved for ${mem.tier} membership.`,
        "success"
      );
    }
  };

  const handleRejectKYC = (memberId: string, reason: string) => {
    const mem = mockService.rejectMemberKYC(memberId, reason);
    if (mem) {
      onNotifyToast(
        "KYC Registration Rejected",
        `Application for ${mem.fullName} rejected: ${reason}`,
        "error"
      );
    }
  };

  const pendingKYCCount = members.filter((m) => m.kycVerificationStatus === "Pending Approval").length;
  const pendingClaimsCount = claims.filter((c) => c.status === "Pending" || c.status === "Under Review").length;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full mb-2">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
            <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">
              Executive Administration & Audit Portal
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white">Partner Bank & Member Verification Panel</h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              const pending = claims.find((c) => c.status === "Pending" || c.status === "Under Review");
              if (pending) {
                handleApproveAndDisburse(pending.id);
              } else {
                onNotifyToast("Notice", "All pending claims currently disbursed!", "info");
              }
            }}
            className="px-4 py-2.5 text-xs font-bold text-zinc-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2"
          >
            <svg className="w-4 h-4 text-zinc-950" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Simulate Bank Webhook Payout
          </button>

          {onLockAdmin && (
            <button
              onClick={onLockAdmin}
              className="px-3.5 py-2.5 text-xs font-semibold text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 rounded-xl transition-all flex items-center gap-1.5"
              title="Lock Admin Session"
            >
              <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Lock Admin</span>
            </button>
          )}
        </div>
      </div>

      {/* KPI Metrics Bar */}
      <AdminMetricsBar metrics={metrics} />

      {/* Admin Sub-Tabs Navigation */}
      <div className="flex border-b border-zinc-800 space-x-6 text-sm font-semibold">
        <button
          onClick={() => setActiveAdminTab("members")}
          className={`pb-3 transition-all flex items-center gap-2 ${
            activeAdminTab === "members"
              ? "text-purple-400 border-b-2 border-purple-400 font-bold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <span>Member Directory & KYC Approvals</span>
          {pendingKYCCount > 0 && (
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-400 text-zinc-950 font-mono">
              {pendingKYCCount} Pending
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveAdminTab("claims")}
          className={`pb-3 transition-all flex items-center gap-2 ${
            activeAdminTab === "claims"
              ? "text-purple-400 border-b-2 border-purple-400 font-bold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <span>Emergency Claims & Bank Payouts</span>
          {pendingClaimsCount > 0 && (
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-mono">
              {pendingClaimsCount} Claims
            </span>
          )}
        </button>
      </div>

      {/* Sub-Tab View Router */}
      {activeAdminTab === "members" && (
        <MemberListTable
          members={members}
          onApproveKYC={handleApproveKYC}
          onRejectKYC={handleRejectKYC}
        />
      )}

      {activeAdminTab === "claims" && (
        <div className="space-y-8">
          <ClaimsQueueTable
            claims={claims}
            onSelectClaim={(claim) => setSelectedClaim(claim)}
            onDisburseClaim={handleApproveAndDisburse}
          />

          <TransactionAuditLog transactions={transactions} />
        </div>
      )}

      {/* Side-Drawer Claim Detail Inspector */}
      <ClaimDetailDrawer
        claim={selectedClaim}
        onClose={() => setSelectedClaim(null)}
        onApproveAndDisburse={handleApproveAndDisburse}
        onFlagClaim={handleFlagClaim}
        onRejectClaim={handleRejectClaim}
      />
    </div>
  );
};

export default AdminPortal;
