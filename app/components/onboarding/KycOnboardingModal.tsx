"use client";

import React, { useState } from "react";
import { TierLevel, MemberKYC } from "../../types";
import { MOCK_PARTNER_BANKS } from "../../mock/seedData";
import { mockService } from "../../mock/mockService";

interface KycOnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (member: MemberKYC) => void;
  defaultTier?: TierLevel;
}

export const KycOnboardingModal: React.FC<KycOnboardingModalProps> = ({
  isOpen,
  onClose,
  onComplete,
  defaultTier = "Silver"
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  const [formData, setFormData] = useState({
    fullName: "Maria Clara Santos",
    email: "maria.santos@dreamcare.ph",
    phone: "+63 917 849 2011",
    address: "Unit 1402, High Street Towers, BGC, Taguig",
    idType: "Philippine National ID",
    idNumber: "7820-1928-3912-0041",
    beneficiaryName: "Juan Dela Cruz Santos",
    beneficiaryRelation: "Spouse",
    tier: defaultTier,
    partnerBank: "Bank of the Philippine Islands (BPI)",
    bankAccountNumber: "0012-9482-11"
  });

  if (!isOpen) return null;

  const handleNext = () => {
    if (step < 3) {
      setStep((prev) => (prev + 1) as any);
    } else if (step === 3) {
      // Complete Registration
      // BACKEND (Server Endpoint): POST /api/v1/member/onboard
      const created = mockService.registerMember({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        idType: formData.idType,
        idNumber: formData.idNumber,
        tier: formData.tier,
        beneficiaryName: formData.beneficiaryName,
        beneficiaryRelation: formData.beneficiaryRelation,
        partnerBank: formData.partnerBank,
        bankAccountNumber: formData.bankAccountNumber
      });

      setStep(4);
      onComplete(created);
    }
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fade-in-up">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Glow accent */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-sky-500/10 blur-2xl rounded-full pointer-events-none"></div>

        {/* Modal Header */}
        <div className="flex justify-between items-center pb-5 border-b border-zinc-800">
          <div>
            <div className="flex items-center space-x-2 text-[10px] font-mono text-sky-400 font-bold uppercase tracking-wider">
              <span>Step {step} of 4</span>
              <span>•</span>
              <span>KYC Member Onboarding</span>
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight mt-0.5">
              {step === 1 && "Personal & Identification Info"}
              {step === 2 && "Beneficiary Nomination"}
              {step === 3 && "Plan & Partner Bank Linkage"}
              {step === 4 && "Membership ID Certificate Ready!"}
            </h3>
          </div>
          {step !== 4 && (
            <button
              onClick={onClose}
              className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-zinc-950 h-1.5 rounded-full my-5 overflow-hidden border border-zinc-850">
          <div
            className="bg-gradient-to-r from-sky-400 to-indigo-500 h-full transition-all duration-500"
            style={{ width: `${(step / 4) * 100}%` }}
          ></div>
        </div>

        {/* Step 1: Personal Info */}
        {step === 1 && (
          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-zinc-300 font-medium mb-1">Full Legal Name</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-sky-500 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-zinc-300 font-medium mb-1">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-sky-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-zinc-300 font-medium mb-1">Mobile Number</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-zinc-300 font-medium mb-1">Residential Address</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-sky-500 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-zinc-300 font-medium mb-1">Government ID Type</label>
                <select
                  value={formData.idType}
                  onChange={(e) => setFormData({ ...formData, idType: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-sky-500 focus:outline-none"
                >
                  <option>Philippine National ID</option>
                  <option>Passport</option>
                  <option>Driver's License</option>
                  <option>UMID</option>
                  <option>SSS / GSIS ID</option>
                </select>
              </div>
              <div>
                <label className="block text-zinc-300 font-medium mb-1">ID Number</label>
                <input
                  type="text"
                  value={formData.idNumber}
                  onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Beneficiary Nomination */}
        {step === 2 && (
          <div className="space-y-4 text-xs">
            <div className="p-3.5 bg-zinc-950/60 border border-zinc-850 rounded-2xl mb-2">
              <p className="text-zinc-400 leading-relaxed">
                Nominate a primary beneficiary who will receive immediate emergency cash assistance in the event of severe accidental hospitalization or incapacity.
              </p>
            </div>
            <div>
              <label className="block text-zinc-300 font-medium mb-1">Beneficiary Full Name</label>
              <input
                type="text"
                value={formData.beneficiaryName}
                onChange={(e) => setFormData({ ...formData, beneficiaryName: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-sky-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-zinc-300 font-medium mb-1">Relationship to Member</label>
              <select
                value={formData.beneficiaryRelation}
                onChange={(e) => setFormData({ ...formData, beneficiaryRelation: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-sky-500 focus:outline-none"
              >
                <option>Spouse</option>
                <option>Child</option>
                <option>Parent</option>
                <option>Sibling</option>
                <option>Legal Guardian</option>
              </select>
            </div>
          </div>
        )}

        {/* Step 3: Plan & Partner Bank Integration */}
        {step === 3 && (
          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-zinc-300 font-medium mb-1">Select Membership Plan</label>
              <div className="grid grid-cols-3 gap-2">
                {(["Basic", "Silver", "Gold"] as TierLevel[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFormData({ ...formData, tier: t })}
                    className={`py-2.5 px-3 rounded-xl border text-center font-bold transition-all ${
                      formData.tier === t
                        ? "bg-sky-500/20 border-sky-400 text-sky-300 shadow-md"
                        : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                    }`}
                  >
                    {t} Plan
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-zinc-300 font-medium mb-1">Partner Bank Payout Destination</label>
              <select
                value={formData.partnerBank}
                onChange={(e) => setFormData({ ...formData, partnerBank: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-sky-500 focus:outline-none"
              >
                {MOCK_PARTNER_BANKS.map((b) => (
                  <option key={b.id} value={b.name}>
                    {b.name} ({b.speed})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-zinc-300 font-medium mb-1">Bank Account Number / Remittance Branch Code</label>
              <input
                type="text"
                value={formData.bankAccountNumber}
                onChange={(e) => setFormData({ ...formData, bankAccountNumber: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-sky-500 focus:outline-none font-mono"
              />
            </div>
          </div>
        )}

        {/* Step 4: Completion */}
        {step === 4 && (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center mx-auto border border-emerald-500/30 animate-bounce">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">KYC Verification Completed!</h4>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto mt-1">
                Your digital membership certificate and QR passbook have been initialized on the partner bank gateway.
              </p>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex justify-between items-center pt-6 mt-6 border-t border-zinc-800">
          {step > 1 && step < 4 ? (
            <button
              onClick={() => setStep((prev) => (prev - 1) as any)}
              className="px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
            >
              Back
            </button>
          ) : (
            <div></div>
          )}

          {step < 4 ? (
            <button
              onClick={handleNext}
              className="px-5 py-2.5 text-xs font-bold text-zinc-950 bg-gradient-to-r from-sky-400 to-indigo-400 hover:from-sky-300 hover:to-indigo-300 rounded-xl shadow-lg shadow-sky-500/20 transition-all"
            >
              {step === 3 ? "Complete & Issue ID" : "Continue"}
            </button>
          ) : (
            <button
              onClick={onClose}
              className="w-full py-3 text-xs font-bold text-zinc-950 bg-gradient-to-r from-sky-400 to-indigo-400 hover:from-sky-300 hover:to-indigo-300 rounded-xl shadow-lg shadow-sky-500/20 transition-all"
            >
              Open Member Dashboard
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default KycOnboardingModal;
