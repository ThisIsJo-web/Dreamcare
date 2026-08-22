"use client";

import React from "react";
import { MOCK_PARTNER_BANKS } from "../../mock/seedData";

export const PartnerBankBanner: React.FC = () => {
  return (
    <section className="w-full bg-zinc-950/60 border-y border-zinc-900 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <div>
            <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest block mb-1">
              Automated Financial Switch
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Real-Time Partner Bank Disbursement Network
            </h3>
          </div>
          <p className="text-xs text-zinc-400 max-w-md font-light">
            Approved claims trigger instant webhook payout execution directly to major Philippine banks, digital e-wallets, and over-the-counter remittance channels.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {MOCK_PARTNER_BANKS.map((bank) => (
            <div
              key={bank.id}
              className="p-4 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl flex flex-col items-center justify-center text-center hover:border-sky-500/40 transition-all duration-300 group"
            >
              <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">{bank.icon}</span>
              <h4 className="text-xs font-bold text-zinc-200 group-hover:text-white leading-tight">{bank.code}</h4>
              <p className="text-[9px] text-emerald-400 font-mono mt-1 font-semibold">{bank.speed}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnerBankBanner;
