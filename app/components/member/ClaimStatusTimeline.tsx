"use client";

import React from "react";
import { EmergencyClaim } from "../../types";

interface ClaimStatusTimelineProps {
  claim: EmergencyClaim;
}

export const ClaimStatusTimeline: React.FC<ClaimStatusTimelineProps> = ({ claim }) => {
  const steps = [
    { label: "Submitted", desc: "Claim filed digitally by member" },
    { label: "Under Review", desc: "Automated KYC & Receipt audit" },
    { label: "Approved", desc: "Executive admin sign-off" },
    { label: "Disbursed", desc: `Direct API payout to ${claim.bankName}` }
  ];

  const getStepIndex = (status: EmergencyClaim["status"]) => {
    switch (status) {
      case "Submitted":
        return 0;
      case "Under Review":
        return 1;
      case "Approved":
        return 2;
      case "Disbursed":
        return 3;
      case "Flagged":
        return 1;
      case "Rejected":
        return 1;
      default:
        return 0;
    }
  };

  const currentIndex = getStepIndex(claim.status);
  const isFlagged = claim.status === "Flagged";
  const isRejected = claim.status === "Rejected";

  return (
    <div className="w-full py-4">
      {/* Progress Bar Container */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
        
        {steps.map((step, idx) => {
          const isCompleted = idx < currentIndex || (idx === currentIndex && claim.status === "Disbursed");
          const isCurrent = idx === currentIndex && claim.status !== "Disbursed";

          let circleColor = "bg-zinc-800 border-zinc-700 text-zinc-500";
          let lineStyle = "bg-zinc-800";

          if (isCompleted) {
            circleColor = "bg-emerald-500 border-emerald-400 text-zinc-950 shadow-md shadow-emerald-500/20";
            lineStyle = "bg-emerald-500";
          } else if (isCurrent) {
            if (isFlagged) {
              circleColor = "bg-orange-500 border-orange-400 text-zinc-950 animate-pulse";
            } else if (isRejected) {
              circleColor = "bg-rose-500 border-rose-400 text-zinc-950";
            } else {
              circleColor = "bg-sky-400 border-sky-300 text-zinc-950 animate-pulse shadow-md shadow-sky-500/30";
            }
          }

          return (
            <div key={idx} className="relative flex flex-col items-start space-y-2">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-black transition-all ${circleColor}`}>
                  {isCompleted ? "✓" : idx + 1}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">{step.label}</h4>
                  <p className="text-[10px] text-zinc-400 font-light">{step.desc}</p>
                </div>
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-4 left-8 right-4 h-[2px] bg-zinc-800 -z-10">
                  <div
                    className={`h-full transition-all duration-500 ${isCompleted ? "bg-emerald-500" : "w-0"}`}
                  ></div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Disbursed Reference Code */}
      {claim.disbursementRef && (
        <div className="mt-5 p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-between text-xs">
          <div>
            <span className="text-emerald-400 font-bold">✓ Partner Bank Settlement Completed</span>
            <p className="text-[10px] text-zinc-300 mt-0.5 font-mono">Reference No: {claim.disbursementRef}</p>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/20 px-2.5 py-1 rounded-full">
            200 OK — Direct Switch
          </span>
        </div>
      )}

      {/* Flagged Reason Box */}
      {isFlagged && (
        <div className="mt-5 p-3.5 bg-orange-500/10 border border-orange-500/30 rounded-2xl text-xs text-orange-300">
          <span className="font-bold">⚠️ Claim Flagged for Additional Audit:</span>
          <p className="text-[11px] mt-0.5 font-light">{claim.flagReason}</p>
        </div>
      )}
    </div>
  );
};

export default ClaimStatusTimeline;
