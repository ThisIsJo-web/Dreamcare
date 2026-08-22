import React from "react";
import { ClaimStatus, MemberStatus } from "../../types";

interface StatusBadgeProps {
  status: ClaimStatus | MemberStatus | string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = "" }) => {
  let badgeStyle = "bg-zinc-800 text-zinc-300 border-zinc-700";
  let dotStyle = "bg-zinc-400";

  switch (status) {
    case "Active":
    case "Good Standing":
    case "Approved":
      badgeStyle = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      dotStyle = "bg-emerald-400 animate-pulse";
      break;
    case "Disbursed":
      badgeStyle = "bg-sky-500/10 text-sky-400 border-sky-500/20";
      dotStyle = "bg-sky-400";
      break;
    case "Submitted":
    case "Pending":
      badgeStyle = "bg-amber-500/10 text-amber-400 border-amber-500/20";
      dotStyle = "bg-amber-400 animate-pulse";
      break;
    case "Under Review":
      badgeStyle = "bg-indigo-500/10 text-indigo-400 border-indigo-500/20";
      dotStyle = "bg-indigo-400 animate-pulse";
      break;
    case "Flagged":
      badgeStyle = "bg-orange-500/10 text-orange-400 border-orange-500/20";
      dotStyle = "bg-orange-400";
      break;
    case "Rejected":
    case "Grace Period":
      badgeStyle = "bg-rose-500/10 text-rose-400 border-rose-500/20";
      dotStyle = "bg-rose-400";
      break;
    default:
      break;
  }

  return (
    <span
      className={`inline-flex items-center space-x-1.5 px-2.5 py-1 text-[11px] font-bold tracking-wide rounded-full border ${badgeStyle} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotStyle}`}></span>
      <span>{status}</span>
    </span>
  );
};

export default StatusBadge;
