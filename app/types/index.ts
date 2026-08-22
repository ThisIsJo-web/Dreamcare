export type TierLevel = "Basic" | "Silver" | "Gold";

export interface MembershipTier {
  id: string;
  name: string;
  level: TierLevel;
  monthlyContribution: number; // in PHP
  hospitalCashBenefit: number; // daily benefit in PHP
  accidentalCoverageLimit: number; // in PHP
  emergencyClaimCap: number; // max per single claim in PHP
  features: string[];
  popular?: boolean;
}

export type MemberStatus = "Active" | "Good Standing" | "Grace Period" | "Pending KYC" | "Pending Approval";

export interface MemberKYC {
  id: string; // e.g. "MEM-88219"
  fullName: string;
  email: string;
  phone: string;
  address: string;
  idType: string; // e.g. "Passport", "Driver's License", "UMID"
  idNumber: string;
  tier: TierLevel;
  beneficiaryName: string;
  beneficiaryRelation: string;
  partnerBank: string; // e.g. "BPI", "BDO Unibank", "Metrobank", "Maya", "GCash"
  bankAccountNumber: string;
  status: MemberStatus;
  joinedDate: string; // YYYY-MM-DD
  totalContributions: number; // Total amount paid in PHP
  availableAllowance: number; // Remaining claim cap in PHP
  qrCodeSeed: string;
  duesStatus?: "Up to Date" | "Due Soon" | "Overdue";
  advancedPayments?: number; // in PHP
  creditScore?: number; // e.g. 300 to 850
  kycVerificationStatus?: "Pending Approval" | "Verified" | "Rejected";
}

export interface ContributionRecord {
  id: string;
  memberId: string;
  date: string; // YYYY-MM-DD
  amount: number; // in PHP
  channel: string; // e.g. "Auto-Debit BPI", "GCash Direct", "OTC PayMaya"
  referenceNo: string;
  status: "Completed" | "Pending" | "Failed";
}

export type ClaimStatus = "Pending" | "Submitted" | "Under Review" | "Approved" | "Disbursed" | "Flagged" | "Rejected";
export type IncidentType = "Accident Hospitalization" | "Medical Emergency" | "Natural Disaster Relief" | "Critical Illness Support";
export type PayoutRoute = "Partner Bank API (Instant)" | "OTC Remittance Branch" | "Digital Wallet Transfer";

export interface ClaimDocument {
  id: string;
  name: string;
  size: string;
  type: string;
  previewUrl?: string;
}

export interface EmergencyClaim {
  id: string; // e.g. "CLM-90412"
  memberId: string;
  memberName: string;
  memberTier: TierLevel;
  incidentType: IncidentType;
  incidentDate: string;
  description: string;
  amountRequested: number; // in PHP
  amountApproved?: number; // in PHP
  payoutRoute: PayoutRoute;
  bankName: string;
  accountMasked: string;
  status: ClaimStatus;
  documents: ClaimDocument[];
  submittedAt: string; // ISO string or format
  reviewedAt?: string;
  disbursedAt?: string;
  disbursementRef?: string; // e.g. "DISB-883921-BPI"
  flagReason?: string;
  rejectionReason?: string;
}

export interface DisbursementTransaction {
  id: string;
  referenceNo: string;
  claimId: string;
  memberId: string;
  memberName: string;
  partnerBank: string;
  accountMasked: string;
  amount: number;
  status: "SUCCESS" | "PROCESSING" | "FAILED";
  timestamp: string;
  rawWebhookPayload?: string;
}

export interface AdminMetrics {
  totalActiveMembers: number;
  monthlyInflows: number;
  pendingEmergencyClaims: number;
  totalDisbursedYTD: number;
  poolHealthIndex: number; // 0 - 100%
}
