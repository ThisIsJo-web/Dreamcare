"use client";

import React, { useState } from "react";
import { DisbursementTransaction } from "../../types";

interface TransactionAuditLogProps {
  transactions: DisbursementTransaction[];
}

export const TransactionAuditLog: React.FC<TransactionAuditLogProps> = ({ transactions }) => {
  const [selectedTx, setSelectedTx] = useState<DisbursementTransaction | null>(null);

  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-3xl p-6 space-y-4 backdrop-blur-xl">
      <div className="flex justify-between items-center pb-4 border-b border-zinc-800">
        <div>
          <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest block">
            Partner Bank Webhook Sandbox
          </span>
          <h3 className="text-lg font-bold text-white tracking-tight mt-0.5">
            Partner Bank Disbursement Audit Log
          </h3>
        </div>
        <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold rounded-full border border-emerald-500/20 animate-pulse">
          WEBHOOK GATEWAY: ONLINE
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-400 font-mono">
              <th className="pb-3 px-3 font-semibold">TIMESTAMP</th>
              <th className="pb-3 px-3 font-semibold">REFERENCE CODE</th>
              <th className="pb-3 px-3 font-semibold">MEMBER & CLAIM</th>
              <th className="pb-3 px-3 font-semibold">PARTNER BANK</th>
              <th className="pb-3 px-3 font-semibold text-right">DISBURSED AMOUNT</th>
              <th className="pb-3 px-3 font-semibold text-center">WEBHOOK STATUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-850">
            {transactions.map((tx) => (
              <tr
                key={tx.id}
                onClick={() => setSelectedTx(tx)}
                className="hover:bg-zinc-850/60 cursor-pointer transition-colors"
              >
                <td className="py-3 px-3 font-mono text-zinc-400">{new Date(tx.timestamp).toLocaleTimeString()}</td>
                <td className="py-3 px-3 font-mono font-bold text-sky-400">{tx.referenceNo}</td>
                <td className="py-3 px-3">
                  <p className="font-bold text-white">{tx.memberName}</p>
                  <p className="text-[10px] text-zinc-400 font-mono">{tx.claimId}</p>
                </td>
                <td className="py-3 px-3">
                  <p className="text-zinc-200 font-medium">{tx.partnerBank}</p>
                  <p className="text-[10px] text-zinc-500 font-mono">{tx.accountMasked}</p>
                </td>
                <td className="py-3 px-3 text-right font-extrabold text-emerald-400">
                  ₱{tx.amount.toLocaleString()}
                </td>
                <td className="py-3 px-3 text-center">
                  <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    200_OK
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Raw Webhook Payload Modal / Inspector */}
      {selectedTx && (
        <div className="mt-4 p-4 bg-zinc-950 border border-zinc-800 rounded-2xl space-y-2">
          <div className="flex justify-between items-center pb-2 border-b border-zinc-850">
            <span className="text-xs font-mono font-bold text-sky-400">
              RAW WEBHOOK PAYLOAD — {selectedTx.referenceNo}
            </span>
            <button
              onClick={() => setSelectedTx(null)}
              className="text-xs text-zinc-500 hover:text-white"
            >
              Close Payload
            </button>
          </div>
          <pre className="text-[11px] font-mono text-emerald-400 bg-zinc-900/80 p-3 rounded-xl overflow-x-auto">
            {selectedTx.rawWebhookPayload}
          </pre>
        </div>
      )}
    </div>
  );
};

export default TransactionAuditLog;
