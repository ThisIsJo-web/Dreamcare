"use client";

import React, { useState } from "react";
import { EmergencyClaim, IncidentType, PayoutRoute } from "../../types";
import { MOCK_PARTNER_BANKS } from "../../mock/seedData";
import { mockService } from "../../mock/mockService";

interface EmergencyClaimModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitted: (claim: EmergencyClaim) => void;
}

export const EmergencyClaimModal: React.FC<EmergencyClaimModalProps> = ({
  isOpen,
  onClose,
  onSubmitted
}) => {
  const member = mockService.getMember();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [incidentType, setIncidentType] = useState<IncidentType>("Accident Hospitalization");
  const [incidentDate, setIncidentDate] = useState("2026-08-20");
  const [description, setDescription] = useState("Hospital emergency confinement due to sudden acute fever and dehydration requiring IV administration.");
  const [amountRequested, setAmountRequested] = useState(15000);
  const [payoutRoute, setPayoutRoute] = useState<PayoutRoute>("Partner Bank API (Instant)");
  const [bankName, setBankName] = useState(member.partnerBank);
  const [accountMasked, setAccountMasked] = useState(member.bankAccountNumber);

  const [uploadedFiles, setUploadedFiles] = useState([
    { id: "file-1", name: "Hospital_ER_Statement.pdf", size: "2.1 MB", type: "application/pdf" },
    { id: "file-2", name: "Medical_Receipt_OR102.png", size: "1.4 MB", type: "image/png" }
  ]);

  if (!isOpen) return null;

  const handleFileUploadMock = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setUploadedFiles((prev) => [
        ...prev,
        {
          id: `file-${Date.now()}`,
          name: file.name,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
          type: file.type
        }
      ]);
    }
  };

  const handleSubmit = () => {
    // BACKEND (Server Endpoint): POST /api/v1/claims/submit
    const created = mockService.submitClaim({
      incidentType,
      incidentDate,
      description,
      amountRequested,
      payoutRoute,
      bankName,
      accountMasked,
      documents: uploadedFiles
    });

    onSubmitted(created);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[160] flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fade-in-up">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Glow accent */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-rose-500/10 blur-2xl rounded-full pointer-events-none"></div>

        {/* Modal Header */}
        <div className="flex justify-between items-center pb-5 border-b border-zinc-800">
          <div>
            <div className="flex items-center space-x-2 text-[10px] font-mono text-rose-400 font-bold uppercase tracking-wider">
              <span>Step {step} of 3</span>
              <span>•</span>
              <span>Fast-Track Emergency Claim</span>
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight mt-0.5">
              {step === 1 && "Incident & Claim Amount"}
              {step === 2 && "Attach Hospital Proof & Receipts"}
              {step === 3 && "Confirm Bank Payout Destination"}
            </h3>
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

        {/* Step 1: Details & Amount */}
        {step === 1 && (
          <div className="space-y-4 text-xs pt-4">
            <div>
              <label className="block text-zinc-300 font-medium mb-1">Incident Type</label>
              <select
                value={incidentType}
                onChange={(e) => setIncidentType(e.target.value as IncidentType)}
                className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-rose-500 focus:outline-none"
              >
                <option>Accident Hospitalization</option>
                <option>Medical Emergency</option>
                <option>Natural Disaster Relief</option>
                <option>Critical Illness Support</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-zinc-300 font-medium mb-1">Incident Date</label>
                <input
                  type="date"
                  value={incidentDate}
                  onChange={(e) => setIncidentDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-rose-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-zinc-300 font-medium mb-1">Amount Requested (PHP)</label>
                <input
                  type="number"
                  value={amountRequested}
                  onChange={(e) => setAmountRequested(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-rose-500 focus:outline-none font-bold"
                />
                <p className="text-[10px] text-zinc-500 mt-1">Available Cap: ₱{member.availableAllowance.toLocaleString()}</p>
              </div>
            </div>

            <div>
              <label className="block text-zinc-300 font-medium mb-1">Brief Description of Emergency</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-rose-500 focus:outline-none"
              ></textarea>
            </div>
          </div>
        )}

        {/* Step 2: Proof Uploader */}
        {step === 2 && (
          <div className="space-y-4 text-xs pt-4">
            <div>
              <label className="block text-zinc-300 font-medium mb-2">Hospital Receipt / Statement Upload</label>
              
              <div className="border-2 border-dashed border-zinc-800 hover:border-sky-500/50 bg-zinc-950/60 rounded-2xl p-6 text-center cursor-pointer transition-all">
                <input
                  type="file"
                  id="claim-file"
                  className="hidden"
                  onChange={handleFileUploadMock}
                />
                <label htmlFor="claim-file" className="cursor-pointer block">
                  <svg className="w-8 h-8 text-zinc-500 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 0115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="text-xs text-zinc-300 font-semibold">Click to upload hospital receipts or drag files here</p>
                  <p className="text-[10px] text-zinc-500 mt-1 font-mono">PNG, JPG, PDF (Max 10MB)</p>
                </label>
              </div>
            </div>

            {/* Attached Files List */}
            <div className="space-y-2">
              <p className="text-[10px] font-mono text-zinc-400 uppercase font-bold">Attached Documents ({uploadedFiles.length})</p>
              {uploadedFiles.map((file) => (
                <div key={file.id} className="p-3 bg-zinc-950 border border-zinc-850 rounded-xl flex justify-between items-center">
                  <div className="flex items-center space-x-2.5">
                    <svg className="w-5 h-5 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <div>
                      <p className="text-xs font-bold text-white leading-tight">{file.name}</p>
                      <p className="text-[10px] text-zinc-500 font-mono">{file.size}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setUploadedFiles(uploadedFiles.filter((f) => f.id !== file.id))}
                    className="text-zinc-500 hover:text-rose-400 p-1"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Payout Route */}
        {step === 3 && (
          <div className="space-y-4 text-xs pt-4">
            <div>
              <label className="block text-zinc-300 font-medium mb-1">Disbursement Route</label>
              <select
                value={payoutRoute}
                onChange={(e) => setPayoutRoute(e.target.value as PayoutRoute)}
                className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-rose-500 focus:outline-none"
              >
                <option>Partner Bank API (Instant)</option>
                <option>Digital Wallet Transfer</option>
                <option>OTC Remittance Branch</option>
              </select>
            </div>

            <div>
              <label className="block text-zinc-300 font-medium mb-1">Destination Bank / Channel</label>
              <select
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-rose-500 focus:outline-none"
              >
                {MOCK_PARTNER_BANKS.map((b) => (
                  <option key={b.id} value={b.name}>
                    {b.name} ({b.speed})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-zinc-300 font-medium mb-1">Account Number / Account Code</label>
              <input
                type="text"
                value={accountMasked}
                onChange={(e) => setAccountMasked(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:border-rose-500 focus:outline-none font-mono"
              />
            </div>

            <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-2xl">
              <p className="text-[11px] text-rose-300 leading-relaxed font-light">
                ⚡ Upon approval, funds will be immediately disbursed to {bankName} via partner bank webhook integration.
              </p>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex justify-between items-center pt-6 mt-6 border-t border-zinc-800">
          {step > 1 ? (
            <button
              onClick={() => setStep((prev) => (prev - 1) as any)}
              className="px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
            >
              Back
            </button>
          ) : (
            <div></div>
          )}

          {step < 3 ? (
            <button
              onClick={() => setStep((prev) => (prev + 1) as any)}
              className="px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-400 hover:to-red-500 rounded-xl shadow-lg shadow-rose-500/20 transition-all"
            >
              Next Step
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-6 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 rounded-xl shadow-lg shadow-emerald-500/20 transition-all"
            >
              Submit & Trigger Audit
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmergencyClaimModal;
