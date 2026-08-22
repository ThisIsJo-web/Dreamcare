"use client";

import React from "react";

export type ViewMode = "landing" | "onboarding" | "member" | "admin";

interface HeaderNavProps {
  currentView: ViewMode;
  onSelectView: (view: ViewMode) => void;
  onOpenOnboarding: () => void;
  onOpenClaimModal: () => void;
  pendingCount?: number;
  isAdminAuthenticated?: boolean;
  onOpenAdminAuth?: () => void;
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  currentView,
  onSelectView,
  onOpenOnboarding,
  onOpenClaimModal,
  pendingCount = 0,
  isAdminAuthenticated = false,
  onOpenAdminAuth,
  theme = "dark",
  onToggleTheme
}) => {
  const handleAdminClick = () => {
    if (isAdminAuthenticated) {
      onSelectView("admin");
    } else if (onOpenAdminAuth) {
      onOpenAdminAuth();
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3.5 flex flex-wrap md:flex-nowrap items-center justify-between gap-2.5 sm:gap-4">
        
        {/* Brand Logo */}
        <div 
          onClick={() => onSelectView("landing")}
          className="flex items-center space-x-2.5 sm:space-x-3 cursor-pointer group shrink-0"
        >
          <div className="relative w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center bg-gradient-to-br from-sky-400 to-indigo-600 rounded-xl shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform duration-300">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <span className="text-base sm:text-lg font-extrabold tracking-tight text-white flex items-center gap-1.5">
              DreamCare <span className="text-sky-400 text-[10px] sm:text-xs font-mono font-semibold px-1.5 py-0.5 bg-sky-500/10 border border-sky-500/20 rounded-md">PoC</span>
            </span>
            <p className="text-[10px] text-zinc-400 font-mono hidden sm:block">Pre-Need Mutual Benefit Portal</p>
          </div>
        </div>

        {/* Customer View Switcher */}
        <div className="order-3 md:order-2 w-full md:w-auto flex items-center justify-center bg-zinc-900/90 border border-zinc-800 p-1 rounded-2xl shadow-inner text-xs font-semibold overflow-x-auto">
          <button
            onClick={() => onSelectView("landing")}
            className={`px-3.5 py-1.5 rounded-xl transition-all duration-200 whitespace-nowrap ${
              currentView === "landing"
                ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-850"
            }`}
          >
            Landing Page
          </button>
          
          <button
            onClick={() => onSelectView("onboarding")}
            className={`px-3.5 py-1.5 rounded-xl transition-all duration-200 whitespace-nowrap ${
              currentView === "onboarding"
                ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-850"
            }`}
          >
            KYC Onboarding
          </button>

          <button
            onClick={() => onSelectView("member")}
            className={`px-3.5 py-1.5 rounded-xl transition-all duration-200 whitespace-nowrap ${
              currentView === "member"
                ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-850"
            }`}
          >
            Member Portal
          </button>
        </div>

        {/* Action Buttons & Password Protected Admin Button */}
        <div className="flex items-center space-x-2.5">
          {currentView === "member" && (
            <button
              onClick={onOpenClaimModal}
              className="hidden md:flex px-3.5 py-2 text-xs font-bold text-white bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 rounded-xl transition-all items-center gap-1.5 animate-pulse"
            >
              <svg className="w-4 h-4 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Fast Claim Filing
            </button>
          )}

          <button
            onClick={onOpenOnboarding}
            className="hidden sm:block px-4 py-2 text-xs font-bold text-zinc-950 bg-gradient-to-r from-sky-400 to-indigo-400 hover:from-sky-300 hover:to-indigo-300 rounded-xl shadow-lg shadow-sky-500/20 hover:scale-105 active:scale-95 transition-all"
          >
            Join Network
          </button>

          {/* Theme Toggle Button (Light/Dark Mode) */}
          {onToggleTheme && (
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-xl text-zinc-400 hover:text-white bg-zinc-900/90 border border-zinc-800 hover:bg-zinc-850 transition-all flex items-center justify-center"
              title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
            >
              {theme === "dark" ? (
                <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          )}

          {/* Small / Discreet Password-Protected Admin Panel Button */}
          <button
            onClick={handleAdminClick}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 border ${
              currentView === "admin"
                ? "bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-500/30"
                : isAdminAuthenticated
                ? "bg-purple-500/20 text-purple-300 border-purple-500/40 hover:bg-purple-500/30"
                : "bg-zinc-900/90 text-zinc-400 border-zinc-800 hover:text-zinc-200 hover:bg-zinc-850"
            }`}
            title={isAdminAuthenticated ? "Access Admin Dashboard" : "Admin Authentication Required (Password 'admin')"}
          >
            <svg className="w-3.5 h-3.5 text-purple-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span className="hidden xs:inline">Admin Panel</span>
            {pendingCount > 0 && (
              <span className="w-4 h-4 bg-amber-400 text-zinc-950 font-extrabold text-[10px] rounded-full flex items-center justify-center">
                {pendingCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
};

export default HeaderNav;
