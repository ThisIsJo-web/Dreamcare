"use client";

import React from "react";
import { MemberKYC } from "../../types";

interface DigitalIdCardProps {
  member: MemberKYC;
}

export const DigitalIdCard: React.FC<DigitalIdCardProps> = ({ member }) => {
  return (
    <div className="w-full max-w-md bg-gradient-to-br from-zinc-900 via-zinc-900/90 to-indigo-950/60 border border-zinc-800 p-6 rounded-3xl shadow-2xl relative overflow-hidden group">
      {/* Dynamic background shine */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-sky-500/15 blur-3xl rounded-full group-hover:bg-sky-500/25 transition-all duration-700 pointer-events-none"></div>

      {/* Header */}
      <div className="flex justify-between items-start pb-4 border-b border-zinc-800/80">
        <div>
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 bg-sky-500/20 rounded-lg flex items-center justify-center border border-sky-500/30 text-sky-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="text-sm font-extrabold tracking-tight text-white">DreamCare Digital Pass</span>
          </div>
          <p className="text-[10px] text-zinc-400 font-mono mt-0.5">MUTUAL AID SECURITY NETWORK</p>
        </div>

        <span className="px-2.5 py-1 text-[10px] font-mono font-extrabold uppercase rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/30">
          {member.tier} TIER
        </span>
      </div>

      {/* Member Details */}
      <div className="py-5 space-y-4">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Member Name</p>
            <h4 className="text-lg font-extrabold text-white leading-tight mt-0.5">{member.fullName}</h4>
            <p className="text-[10px] text-zinc-400 font-mono mt-0.5">ID: {member.id}</p>
          </div>

          {/* QR Code Simulation */}
          <div className="w-16 h-16 bg-white p-1.5 rounded-xl flex items-center justify-center shadow-lg shrink-0">
            <svg className="w-full h-full text-zinc-950" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm8-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm11-2h1v3h-1v-3zm2 0h3v1h-3v-1zm-2 4h2v2h-2v-2zm3 0h3v4h-1v-3h-2v-1zm-4 3h1v1h-1v-1z" />
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="p-3 bg-zinc-950/60 border border-zinc-850 rounded-xl">
            <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Partner Bank Switch</p>
            <p className="text-xs font-bold text-white mt-0.5 truncate">{member.partnerBank}</p>
            <p className="text-[9px] text-sky-400 font-mono mt-0.5">Acc: {member.bankAccountNumber}</p>
          </div>

          <div className="p-3 bg-zinc-950/60 border border-zinc-850 rounded-xl">
            <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Emergency Allowance</p>
            <p className="text-xs font-bold text-emerald-400 mt-0.5">₱{member.availableAllowance.toLocaleString()}</p>
            <p className="text-[9px] text-zinc-400 font-mono mt-0.5">Max Claim Allowance</p>
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
        <span>JOINED: {member.joinedDate}</span>
        <span className="text-emerald-400 font-bold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          ACTIVE & VERIFIED
        </span>
      </div>
    </div>
  );
};

export default DigitalIdCard;
