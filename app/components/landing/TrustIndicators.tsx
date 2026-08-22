"use client";

import React from "react";

export const TrustIndicators: React.FC = () => {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-16">
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-indigo-950/40 border border-zinc-800 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 blur-3xl rounded-full pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
              Automated Solvency Guard
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              100% Collateralized Safety Pool & Transparent Auditing
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
              Unlike traditional insurance with slow approval bureaucracy, DreamCare operates on an automated mutual pool model. Every contribution is escrow-protected, and claims are verified against verified hospital receipts.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="p-5 bg-zinc-950/60 border border-zinc-850 rounded-2xl">
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Average Settlement Speed</p>
              <p className="text-2xl font-extrabold text-sky-400 mt-1">&lt; 15 Mins</p>
              <p className="text-[10px] text-zinc-400 mt-1 font-mono">Via Direct Partner Bank API</p>
            </div>

            <div className="p-5 bg-zinc-950/60 border border-zinc-850 rounded-2xl">
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Claim Approval Rate</p>
              <p className="text-2xl font-extrabold text-emerald-400 mt-1">99.4%</p>
              <p className="text-[10px] text-zinc-400 mt-1 font-mono">Automated Fraud Detection</p>
            </div>

            <div className="p-5 bg-zinc-950/60 border border-zinc-850 rounded-2xl">
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Solvency Ratio</p>
              <p className="text-2xl font-extrabold text-indigo-400 mt-1">3.4x</p>
              <p className="text-[10px] text-zinc-400 mt-1 font-mono">Above Statutory Minimum</p>
            </div>

            <div className="p-5 bg-zinc-950/60 border border-zinc-850 rounded-2xl">
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Active Members</p>
              <p className="text-2xl font-extrabold text-white mt-1">14,890+</p>
              <p className="text-[10px] text-zinc-400 mt-1 font-mono">Growing 24% MoM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;
