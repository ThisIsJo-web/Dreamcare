"use client";

import React from "react";
import { MOCK_TIERS } from "../../mock/seedData";
import { TierLevel } from "../../types";

interface PlanComparisonProps {
  onSelectTier: (tier: TierLevel) => void;
}

export const PlanComparison: React.FC<PlanComparisonProps> = ({ onSelectTier }) => {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-16">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-sky-500/10 border border-sky-500/20 rounded-full mb-3">
          <span className="w-2 h-2 rounded-full bg-sky-400"></span>
          <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">Transparent Tier Matrix</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Tailored Mutual Protection for Every Family
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 mt-3 font-light leading-relaxed">
          Zero hidden fees. Your monthly contribution goes directly into a audited, fully collateralized mutual emergency trust pool.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {MOCK_TIERS.map((tier) => (
          <div
            key={tier.id}
            className={`relative flex flex-col justify-between p-7 rounded-3xl backdrop-blur-xl border transition-all duration-300 ${
              tier.popular
                ? "bg-gradient-to-b from-zinc-900/90 via-zinc-900/70 to-indigo-950/40 border-sky-500/50 shadow-2xl shadow-sky-500/10 scale-105"
                : "bg-zinc-900/40 border-zinc-800/80 hover:border-zinc-700"
            }`}
          >
            {tier.popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-sky-400 to-indigo-500 text-zinc-950 text-[10px] font-black uppercase tracking-widest rounded-full shadow-md">
                Most Popular Pitch Pick
              </div>
            )}

            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 font-semibold">
                  {tier.level} Tier
                </span>
              </div>

              <div className="mb-6 border-b border-zinc-800/60 pb-6">
                <div className="flex items-baseline space-x-1">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white">₱{tier.monthlyContribution}</span>
                  <span className="text-xs text-zinc-400 font-medium">/ month</span>
                </div>
                <p className="text-[11px] text-sky-400 font-mono mt-1">
                  Max Emergency Claim: ₱{tier.emergencyClaimCap.toLocaleString()}
                </p>
              </div>

              <div className="space-y-3 mb-8">
                <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Coverage Overview</p>
                <div className="flex items-center justify-between text-xs py-1.5 border-b border-zinc-850">
                  <span className="text-zinc-400">Hospital Cash Allowance</span>
                  <span className="text-white font-bold">₱{tier.hospitalCashBenefit.toLocaleString()} / day</span>
                </div>
                <div className="flex items-center justify-between text-xs py-1.5 border-b border-zinc-850">
                  <span className="text-zinc-400">Accidental Coverage Limit</span>
                  <span className="text-emerald-400 font-bold">₱{tier.accidentalCoverageLimit.toLocaleString()}</span>
                </div>

                <ul className="space-y-2.5 pt-3">
                  {tier.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start space-x-2.5 text-xs text-zinc-300">
                      <svg className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              onClick={() => onSelectTier(tier.level)}
              className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition-all duration-200 text-center ${
                tier.popular
                  ? "bg-gradient-to-r from-sky-400 to-indigo-500 text-zinc-950 hover:from-sky-300 hover:to-indigo-400 shadow-lg shadow-sky-500/20"
                  : "bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700"
              }`}
            >
              Select {tier.name}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PlanComparison;
