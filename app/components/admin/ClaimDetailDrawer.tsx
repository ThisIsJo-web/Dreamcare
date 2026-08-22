"use client";

import React, { useState } from "react";
import { EmergencyClaim } from "../../types";
import StatusBadge from "../common/StatusBadge";

interface ClaimDetailDrawerProps {
  claim: EmergencyClaim | null;
  onClose: () => void;
  onApproveAndDisburse: (claimId: string) => void;
  onFlagClaim: (claimId: string, reason: string) => void;
  onRejectClaim: (claimId: string, reason: string) => void;
}

export const ClaimDetailDrawer: React.FC<ClaimDetailDrawerProps> = ({
  claim,
  onClose,
  onApproveAndDisburse,
  onFlagClaim,
  onRejectClaim
}) => {
  const [flagInput, setFlagInput] = useState("");
  const [showFlagBox, setShowFlagBox] = useState(false);

  if (!claim) return null;

  return (
    <div className="fixed inset-0 z-[170] flex justify-end bg-zinc-950/70 backdrop-blur-sm animate-fade-in-up">
      <div className="w-full max-w-xl bg-zinc-900 border-l border-zinc-800 h-full p-6 sm:p-8 overflow-y-auto flex flex-col justify-between shadow-2xl relative">
        
        <div>
          {/* Header */}
          <div className="flex justify-between items-center pb-5 border-b border-zinc-800">
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono font-bold text-sky-400">{claim.id}</span>
                <StatusBadge status={claim.status} />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight mt-1">Claim Verification Inspector</h3>
            </div>

            <button
              onClick={onClose}
              className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Member KYC Overview */}
          <div className="py-5 border-b border-zinc-800 space-y-3">
            <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider">Member KYC Profile</h4>
            <div className="p-4 bg-zinc-950/60 border border-zinc-850 rounded-2xl space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-400">Member Name</span>
                <span className="text-white font-bold">{claim.memberName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Membership Tier</span>
                <span className="text-sky-400 font-bold">{claim.memberTier} Tier</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Member ID</span>
                <span className="text-zinc-300 font-mono">{claim.memberId}</span>
              </div>
            </div>
          </div>

          {/* Incident Details & Payout Route */}
          <div className="py-5 border-b border-zinc-800 space-y-3">
            <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider">Incident & Payout Route</h4>
            
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-zinc-850">
                <span className="text-zinc-400">Incident Type</span>
                <span className="text-white font-bold">{claim.incidentType}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-850">
                <span className="text-zinc-400">Incident Date</span>
                <span className="text-zinc-300 font-mono">{claim.incidentDate}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-850">
                <span className="text-zinc-400">Target Partner Bank</span>
                <span className="text-sky-400 font-bold">{claim.bankName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-850">
                <span className="text-zinc-400">Account Mask</span>
                <span className="text-zinc-300 font-mono">{claim.accountMasked}</span>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-[10px] text-zinc-500 uppercase font-bold">Incident Description</p>
              <p className="text-xs text-zinc-300 mt-1 font-light leading-relaxed p-3 bg-zinc-950/60 rounded-xl border border-zinc-850">
                {claim.description}
              </p>
            </div>
          </div>

          {/* Uploaded Documents */}
          <div className="py-5 border-b border-zinc-800 space-y-3">
            <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider">Uploaded Receipt Proof</h4>
            
            <div className="space-y-2">
              {claim.documents.map((doc) => (
                <div key={doc.id} className="p-3 bg-zinc-950 border border-zinc-850 rounded-xl flex justify-between items-center text-xs">
                  <div className="flex items-center space-x-2.5">
                    <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <div>
                      <p className="font-bold text-white leading-tight">{doc.name}</p>
                      <p className="text-[10px] text-zinc-500 font-mono">{doc.size}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-sky-400 font-mono font-bold px-2 py-0.5 bg-sky-500/10 rounded-md">
                    Verified Stamp
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Amount Calculation */}
          <div className="py-5 space-y-3">
            <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-2xl flex justify-between items-center">
              <div>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Claim Calculation</p>
                <p className="text-lg font-extrabold text-white">₱{claim.amountRequested.toLocaleString()}</p>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                100% Covered
              </span>
            </div>
          </div>
        </div>

        {/* Flag Box Input if active */}
        {showFlagBox && (
          <div className="mb-4 p-3 bg-zinc-950 border border-amber-500/30 rounded-2xl space-y-2">
            <label className="block text-xs text-amber-300 font-medium">Reason for Additional Audit / Flag</label>
            <input
              type="text"
              placeholder="e.g. Needs official hospital stamp..."
              value={flagInput}
              onChange={(e) => setFlagInput(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none"
            />
            <button
              onClick={() => {
                onFlagClaim(claim.id, flagInput || "Missing receipt clarification");
                setShowFlagBox(false);
              }}
              className="w-full py-2 bg-amber-500 text-zinc-950 font-bold text-xs rounded-xl"
            >
              Submit Flag Request
            </button>
          </div>
        )}

        {/* Action Controls */}
        <div className="pt-4 border-t border-zinc-800 space-y-2">
          {claim.status !== "Disbursed" ? (
            <>
              <button
                onClick={() => onApproveAndDisburse(claim.id)}
                className="w-full py-3.5 text-xs font-bold text-zinc-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 rounded-xl shadow-lg shadow-emerald-500/20 transition-all text-center flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4 text-zinc-950" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Approve & Trigger Partner Bank API
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setShowFlagBox(!showFlagBox)}
                  className="py-2.5 text-xs font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 rounded-xl transition-all"
                >
                  Request Additional Proof
                </button>
                <button
                  onClick={() => onRejectClaim(claim.id, "Medical documentation incomplete")}
                  className="py-2.5 text-xs font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 rounded-xl transition-all"
                >
                  Reject Claim
                </button>
              </div>
            </>
          ) : (
            <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-center">
              <p className="text-xs text-emerald-400 font-bold">✓ Payout Disbursed via Partner Bank Switch</p>
              <p className="text-[10px] text-zinc-400 font-mono mt-0.5">Reference Code: {claim.disbursementRef}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default ClaimDetailDrawer;
