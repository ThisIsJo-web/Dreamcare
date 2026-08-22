"use client";

import { useState, useEffect } from "react";
import WordLoader from "./components/word-loader";
import HeaderNav, { ViewMode } from "./components/common/HeaderNav";
import Hero from "./pages/hero";
import KycOnboardingModal from "./components/onboarding/KycOnboardingModal";
import MemberDashboard from "./components/member/MemberDashboard";
import EmergencyClaimModal from "./components/member/EmergencyClaimModal";
import AdminPortal from "./components/admin/AdminPortal";
import AdminAuthModal from "./components/admin/AdminAuthModal";
import ToastNotification, { ToastMessage } from "./components/common/ToastNotification";
import { TierLevel, MemberKYC, EmergencyClaim } from "./types";
import { mockService } from "./mock/mockService";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  // View Navigation Mode: landing | onboarding | member | admin
  const [currentView, setCurrentView] = useState<ViewMode>("landing");

  // Theme Mode: dark | light
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // Admin Password Protection State
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isAdminAuthModalOpen, setIsAdminAuthModalOpen] = useState(false);

  // Modals & Overlay States
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  const [selectedTierForOnboarding, setSelectedTierForOnboarding] = useState<TierLevel>("Silver");

  // Toast System State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const savedTheme = localStorage.getItem("dreamcare_theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      if (savedTheme === "light") {
        document.documentElement.classList.add("light");
      } else {
        document.documentElement.classList.remove("light");
      }
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("dreamcare_theme", nextTheme);
    if (nextTheme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  };

  const addToast = (title: string, message: string, type: ToastMessage["type"]) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, title, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleIntroComplete = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      setShowIntro(false);
    }, 1000);
  };

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      if (showIntro) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
    });
    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = "";
    };
  }, [showIntro]);

  const handleSelectView = (view: ViewMode) => {
    if (view === "admin" && !isAdminAuthenticated) {
      setIsAdminAuthModalOpen(true);
      return;
    }
    setCurrentView(view);
  };

  const handleAdminAuthSuccess = () => {
    setIsAdminAuthenticated(true);
    setIsAdminAuthModalOpen(false);
    setCurrentView("admin");
    addToast(
      "🔓 Administrator Authenticated",
      "Welcome Admin! Access granted to Member Directory & Disburment Approvals.",
      "success"
    );
  };

  const handleStartOnboarding = (tier?: TierLevel) => {
    if (tier) setSelectedTierForOnboarding(tier);
    setIsOnboardingOpen(true);
  };

  const handleOnboardingComplete = (newMember: MemberKYC) => {
    addToast(
      "🎉 KYC Submitted for Verification!",
      `Welcome ${newMember.fullName}! Your ${newMember.tier} registration is queued for Admin approval.`,
      "info"
    );
  };

  const handleClaimSubmitted = (claim: EmergencyClaim) => {
    addToast(
      "🚨 Emergency Claim Submitted!",
      `Claim ${claim.id} has been submitted for instant verification. Expected payout channel: ${claim.bankName}`,
      "info"
    );
    // Switch to member view to observe timeline
    setCurrentView("member");
  };

  const pendingClaimsCount = mockService.getAdminMetrics().pendingEmergencyClaims;

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 overflow-x-hidden selection:bg-sky-500 selection:text-white">
      
      {/* Universal Header Navbar with Customer Segment & Admin Panel */}
      <HeaderNav
        currentView={currentView}
        onSelectView={handleSelectView}
        onOpenOnboarding={() => handleStartOnboarding()}
        onOpenClaimModal={() => setIsClaimModalOpen(true)}
        pendingCount={pendingClaimsCount}
        isAdminAuthenticated={isAdminAuthenticated}
        onOpenAdminAuth={() => setIsAdminAuthModalOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main View Router */}
      <main className="relative z-10 pb-16">
        {currentView === "landing" && (
          <Hero
            onCtaclick={() => handleStartOnboarding("Silver")}
            onSelectTier={(tier) => {
              handleStartOnboarding(tier);
            }}
          />
        )}

        {currentView === "onboarding" && (
          <div className="py-12 px-6 flex flex-col items-center justify-center">
            <button
              onClick={() => handleStartOnboarding("Silver")}
              className="px-6 py-3 text-sm font-bold text-zinc-950 bg-gradient-to-r from-sky-400 to-indigo-400 rounded-xl shadow-lg shadow-sky-500/20"
            >
              Launch Interactive KYC Registration Flow
            </button>
          </div>
        )}

        {currentView === "member" && (
          <MemberDashboard onOpenClaimModal={() => setIsClaimModalOpen(true)} />
        )}

        {currentView === "admin" && isAdminAuthenticated && (
          <AdminPortal
            onNotifyToast={(t, m, type) => addToast(t, m, type)}
            onLockAdmin={() => {
              setIsAdminAuthenticated(false);
              setCurrentView("landing");
              addToast("🔒 Admin Session Locked", "Returned to customer view.", "info");
            }}
          />
        )}
      </main>

      {/* Admin Password Authentication Guard Modal */}
      <AdminAuthModal
        isOpen={isAdminAuthModalOpen}
        onClose={() => setIsAdminAuthModalOpen(false)}
        onSuccess={handleAdminAuthSuccess}
      />

      {/* KYC Registration Modal */}
      <KycOnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        onComplete={(member) => {
          handleOnboardingComplete(member);
          setCurrentView("member");
        }}
        defaultTier={selectedTierForOnboarding}
      />

      {/* Emergency Fast Claim Modal */}
      <EmergencyClaimModal
        isOpen={isClaimModalOpen}
        onClose={() => setIsClaimModalOpen(false)}
        onSubmitted={handleClaimSubmitted}
      />

      {/* Toast Notification Container */}
      <ToastNotification toasts={toasts} onDismiss={removeToast} />

      {/* Intro Loader Screen */}
      {showIntro && (
        <div
          className={`fixed inset-0 z-[300] flex flex-col items-center justify-center bg-zinc-950 transition-opacity duration-1000 ease-in-out ${
            isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <div className="text-center max-w-md w-full px-6 flex flex-col items-center justify-center">
            <div className="w-16 h-16 mb-8 flex items-center justify-center bg-gradient-to-br from-sky-400 to-indigo-600 rounded-2xl shadow-lg shadow-sky-500/20 animate-pulse">
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>

            <WordLoader
              onComplete={handleIntroComplete}
              className="text-white scale-125"
            />

            <div className="w-48 h-[2px] bg-zinc-800 rounded-full mt-12 overflow-hidden relative">
              <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-sky-400 to-indigo-500 rounded-full animate-load-width"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
