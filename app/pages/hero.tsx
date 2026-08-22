"use client";

import React from "react";
import SideRays from "../components/siderays";
import PlanComparison from "../components/landing/PlanComparison";
import PartnerBankBanner from "../components/landing/PartnerBankBanner";
import TrustIndicators from "../components/landing/TrustIndicators";
import { TierLevel } from "../types";

interface HeroProps {
  onCtaclick?: () => void;
  onSelectTier?: (tier: TierLevel) => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaclick, onSelectTier }) => {
  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-sky-500 selection:text-white flex flex-col justify-between">
      
      {/* 1. WebGL Background Rays */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-50">
        <SideRays
          speed={2.5}
          rayColor1="#38bdf8" // Sky Blue glow
          rayColor2="#6366f1" // Indigo glow
          intensity={2.0}
          spread={2.0}
          origin="top-right"
          tilt={-8}
          saturation={1.5}
          blend={0.7}
          falloff={1.4}
          opacity={0.85}
        />
      </div>

      {/* Subtle bottom-left ambient glow */}
      <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-sky-500/10 blur-3xl rounded-full pointer-events-none"></div>

      {/* 2. Hero Core Content */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 flex-grow flex items-center py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 bg-zinc-900/80 border border-zinc-800 rounded-full w-fit animate-pulse">
              <span className="w-2 h-2 rounded-full bg-sky-400"></span>
              <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">Pre-Need & Mutual Benefit Insurance PoC</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Modern Mutual Care for <br className="hidden sm:inline" />
              Your Biggest <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400">Dreams</span>.
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl font-light leading-relaxed">
              Automated member acquisition, digital contribution passbook, fast emergency claim filings, and direct partner bank payout switches (BPI, BDO, GCash, Maya).
            </p>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <button 
                onClick={onCtaclick}
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-bold text-zinc-950 bg-gradient-to-r from-sky-400 to-indigo-500 rounded-xl hover:from-sky-300 hover:to-indigo-400 shadow-lg shadow-sky-500/20 hover:scale-[1.02] active:scale-95 transition-all duration-300 text-center"
              >
                Join Mutual Network
                <svg className="w-5 h-5 ml-2 -mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <a 
                href="#pricing-matrix"
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-white bg-zinc-900/40 backdrop-blur-sm border border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-850 rounded-xl transition-all duration-300 text-center"
              >
                View Tier Matrix
              </a>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-zinc-900/60 max-w-lg">
              <div>
                <p className="text-2xl font-extrabold text-white">99.9%</p>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-1">Claims Settled</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white">&lt; 15 Mins</p>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-1">Partner Bank Payouts</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white">₱125M+</p>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-1">Mutual Pool Reserve</p>
              </div>
            </div>
          </div>

          {/* Right Column: Glassmorphic Smart Contract Mockup */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md bg-zinc-900/40 backdrop-blur-xl border border-zinc-800/80 p-6.5 rounded-3xl shadow-2xl shadow-black/45 relative group overflow-hidden">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-sky-500/10 blur-3xl rounded-full group-hover:bg-sky-500/20 transition-all duration-700"></div>

              {/* Card Top */}
              <div className="flex items-center justify-between pb-4.5 border-b border-zinc-800/60">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-sky-500/10 rounded-xl flex items-center justify-center border border-sky-500/20 text-sky-400">
                    <svg className="w-5.5 h-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 009 11.57V3m12 7.391c0 5.707-3.531 10.77-8.5 12.609" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-wide">Partner Bank Gateway Switch</h3>
                    <p className="text-[9px] text-emerald-400 font-mono tracking-wider">STATUS: REAL-TIME ONLINE</p>
                  </div>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></div>
              </div>

              {/* Card Core Content */}
              <div className="space-y-5 pt-6">
                <div>
                  <div className="flex justify-between items-center text-[11px] text-zinc-400 mb-1.5 font-medium">
                    <span>Mutual Pool Reserve Solvency</span>
                    <span className="text-emerald-400 font-bold">100% Collateralized</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-950/80 rounded-full overflow-hidden border border-zinc-850">
                    <div className="h-full w-full bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500 rounded-full animate-[pulse_3s_infinite]"></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3.5 bg-zinc-950/50 border border-zinc-850 rounded-2xl flex flex-col justify-between">
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Silver Dues</p>
                    <p className="text-lg font-black text-white mt-1">₱350.00</p>
                    <p className="text-[9px] text-zinc-400/60 font-mono mt-0.5">per member / mo</p>
                  </div>
                  <div className="p-3.5 bg-zinc-950/50 border border-zinc-850 rounded-2xl flex flex-col justify-between">
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Max Coverage</p>
                    <p className="text-lg font-black text-white mt-1">₱1,000,000</p>
                    <p className="text-[9px] text-zinc-400/60 font-mono mt-0.5">accidental cap</p>
                  </div>
                </div>

                {/* Live Aid Disbursals Mock Feed */}
                <div className="p-3.5 bg-zinc-950/60 border border-zinc-850 rounded-2xl space-y-2">
                  <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Recent Disbursals</p>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-300 font-medium">🏥 Member #77104 — BDO</span>
                      <span className="text-emerald-400 font-mono font-bold">₱65,000 Paid</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-300 font-medium">🚗 Member #33291 — GCash</span>
                      <span className="text-emerald-400 font-mono font-bold">₱15,000 Paid</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </main>

      {/* 3. Partner Bank Banner */}
      <PartnerBankBanner />

      {/* 4. Plan Matrix Section */}
      <div id="pricing-matrix">
        <PlanComparison onSelectTier={(tier) => onSelectTier?.(tier)} />
      </div>

      {/* 5. Trust Indicators */}
      <TrustIndicators />

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 border-t border-zinc-900/60 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
        <p>© 2026 DreamCare Mutual Benefit Portal & Admin PoC.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-300 transition-colors">Safety Pool Terms</a>
          <a href="#" className="hover:text-zinc-300 transition-colors">Partner Bank API Docs</a>
        </div>
      </footer>

    </div>
  );
};

export default Hero;
