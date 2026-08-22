import { MembershipTier, MemberKYC, ContributionRecord, EmergencyClaim, DisbursementTransaction, AdminMetrics } from "../types";

export const MOCK_TIERS: MembershipTier[] = [
  {
    id: "tier-basic",
    name: "BasicCare Safety",
    level: "Basic",
    monthlyContribution: 150,
    hospitalCashBenefit: 1000,
    accidentalCoverageLimit: 150000,
    emergencyClaimCap: 30000,
    features: [
      "₱1,000 / day Hospital Confinement Cash",
      "Up to ₱150,000 Accidental Protection",
      "Instant 24/7 Digital Claim Filing",
      "Partner Bank Payout within 24 Hrs"
    ],
    popular: false
  },
  {
    id: "tier-silver",
    name: "SilverProtect Shield",
    level: "Silver",
    monthlyContribution: 350,
    hospitalCashBenefit: 2500,
    accidentalCoverageLimit: 400000,
    emergencyClaimCap: 80000,
    features: [
      "₱2,500 / day Hospital Confinement Cash",
      "Up to ₱400,000 Accidental Protection",
      "Priority Verification in Under 2 Hours",
      "Direct API Payout to BDO, BPI & GCash",
      "Dependent Coverage Add-on Option"
    ],
    popular: true
  },
  {
    id: "tier-gold",
    name: "GoldShield Executive",
    level: "Gold",
    monthlyContribution: 750,
    hospitalCashBenefit: 5000,
    accidentalCoverageLimit: 1000000,
    emergencyClaimCap: 200000,
    features: [
      "₱5,000 / day Hospital Confinement Cash",
      "Up to ₱1,000,000 Accidental Protection",
      "VIP Fast-Track Bank Disbursement (<15 mins)",
      "Zero Deductibles on Emergency Claims",
      "24/7 Dedicated Concierge Care Manager"
    ],
    popular: false
  }
];

export const MOCK_PARTNER_BANKS = [
  { id: "bpi", name: "Bank of the Philippine Islands (BPI)", code: "BPI", icon: "🏦", speed: "Instant API" },
  { id: "bdo", name: "BDO Unibank", code: "BDO", icon: "🏛️", speed: "Instant API" },
  { id: "metrobank", name: "Metrobank", code: "MBTC", icon: "🏢", speed: "Instant API" },
  { id: "gcash", name: "GCash Wallet", code: "GCASH", icon: "📱", speed: "Instant API" },
  { id: "maya", name: "Maya Philippines", code: "MAYA", icon: "💳", speed: "Instant API" },
  { id: "palawan", name: "Palawan Express OTC", code: "PEPP", icon: "🏬", speed: "OTC Pick-up" }
];

export const MOCK_INITIAL_MEMBER: MemberKYC = {
  id: "MEM-88219",
  fullName: "Maria Clara Santos",
  email: "maria.santos@dreamcare.ph",
  phone: "+63 917 849 2011",
  address: "Unit 1402, High Street Towers, Bonifacio Global City, Taguig",
  idType: "Philippine National ID",
  idNumber: "7820-1928-3912-0041",
  tier: "Silver",
  beneficiaryName: "Juan Dela Cruz Santos",
  beneficiaryRelation: "Spouse",
  partnerBank: "BPI",
  bankAccountNumber: "0012-9482-11",
  status: "Good Standing",
  joinedDate: "2024-03-15",
  totalContributions: 5950, // 17 months * 350
  availableAllowance: 72500, // 80000 cap - 7500 previous claim
  qrCodeSeed: "DREAMCARE-MEM-88219-VERIFIED-2026",
  duesStatus: "Up to Date",
  advancedPayments: 1050, // 3 months advance
  creditScore: 810,
  kycVerificationStatus: "Verified"
};

export const MOCK_MEMBERS_LIST: MemberKYC[] = [
  MOCK_INITIAL_MEMBER,
  {
    id: "MEM-77104",
    fullName: "Ricardo D. Dalisay",
    email: "cardo.dalisay@dreamcare.ph",
    phone: "+63 918 223 9041",
    address: "124 Sampaguita St., Quezon City, Metro Manila",
    idType: "Passport",
    idNumber: "P998201A",
    tier: "Gold",
    beneficiaryName: "Alyana Arevalo-Dalisay",
    beneficiaryRelation: "Spouse",
    partnerBank: "BDO Unibank",
    bankAccountNumber: "0094-1182-3190",
    status: "Good Standing",
    joinedDate: "2023-11-10",
    totalContributions: 15750,
    availableAllowance: 135000,
    qrCodeSeed: "DREAMCARE-MEM-77104-VERIFIED-2026",
    duesStatus: "Up to Date",
    advancedPayments: 2250,
    creditScore: 845,
    kycVerificationStatus: "Verified"
  },
  {
    id: "MEM-66401",
    fullName: "Elena Rostova-Cruz",
    email: "elena.cruz@dreamcare.ph",
    phone: "+63 920 771 4402",
    address: "Block 8 Lot 14, Subdivision 2, Marikina City",
    idType: "UMID",
    idNumber: "CRN-0111-9482103-9",
    tier: "Basic",
    beneficiaryName: "Marco Cruz",
    beneficiaryRelation: "Child",
    partnerBank: "GCash Wallet",
    bankAccountNumber: "0917-8821-004",
    status: "Active",
    joinedDate: "2025-01-20",
    totalContributions: 2850,
    availableAllowance: 28000,
    qrCodeSeed: "DREAMCARE-MEM-66401-VERIFIED-2026",
    duesStatus: "Due Soon",
    advancedPayments: 0,
    creditScore: 730,
    kycVerificationStatus: "Verified"
  },
  {
    id: "MEM-55120",
    fullName: "Mateo Emilio Alonzo",
    email: "mateo.alonzo@gmail.com",
    phone: "+63 927 334 1109",
    address: "45 Roxas Blvd, Pasay City",
    idType: "Driver's License",
    idNumber: "N01-18-994821",
    tier: "Silver",
    beneficiaryName: "Sofia Alonzo",
    beneficiaryRelation: "Sibling",
    partnerBank: "Metrobank",
    bankAccountNumber: "640-3-64011-2",
    status: "Grace Period",
    joinedDate: "2024-08-05",
    totalContributions: 4200,
    availableAllowance: 56000,
    qrCodeSeed: "DREAMCARE-MEM-55120-WARNING-2026",
    duesStatus: "Overdue",
    advancedPayments: 0,
    creditScore: 610,
    kycVerificationStatus: "Verified"
  },
  {
    id: "MEM-99210",
    fullName: "Joshua Raymundo",
    email: "joshua.raymundo@techph.com",
    phone: "+63 905 441 8892",
    address: "Penthouse B, IT Park, Cebu City",
    idType: "Passport",
    idNumber: "P8491202B",
    tier: "Gold",
    beneficiaryName: "Theresa Raymundo",
    beneficiaryRelation: "Parent",
    partnerBank: "Maya Philippines",
    bankAccountNumber: "0905-4418-892",
    status: "Pending Approval",
    joinedDate: "2026-08-21",
    totalContributions: 750, // Initial Month Dues
    availableAllowance: 200000,
    qrCodeSeed: "DREAMCARE-MEM-99210-PENDING",
    duesStatus: "Up to Date",
    advancedPayments: 0,
    creditScore: 760,
    kycVerificationStatus: "Pending Approval"
  },
  {
    id: "MEM-99302",
    fullName: "Clarisse Villanueva",
    email: "clarisse.v@gmail.com",
    phone: "+63 916 552 1039",
    address: "78 Session Rd, Baguio City",
    idType: "Philippine National ID",
    idNumber: "1092-4481-9920-1123",
    tier: "Silver",
    beneficiaryName: "Paolo Villanueva",
    beneficiaryRelation: "Spouse",
    partnerBank: "BPI",
    bankAccountNumber: "8821-4091-05",
    status: "Pending Approval",
    joinedDate: "2026-08-22",
    totalContributions: 350,
    availableAllowance: 80000,
    qrCodeSeed: "DREAMCARE-MEM-99302-PENDING",
    duesStatus: "Up to Date",
    advancedPayments: 0,
    creditScore: 720,
    kycVerificationStatus: "Pending Approval"
  }
];

export const MOCK_CONTRIBUTIONS: ContributionRecord[] = [
  { id: "TX-901", memberId: "MEM-88219", date: "2026-08-01", amount: 350, channel: "Auto-Debit BPI", referenceNo: "REF-BPI-99482", status: "Completed" },
  { id: "TX-842", memberId: "MEM-88219", date: "2026-07-01", amount: 350, channel: "Auto-Debit BPI", referenceNo: "REF-BPI-88310", status: "Completed" },
  { id: "TX-781", memberId: "MEM-88219", date: "2026-06-01", amount: 350, channel: "Auto-Debit BPI", referenceNo: "REF-BPI-77401", status: "Completed" },
  { id: "TX-710", memberId: "MEM-88219", date: "2026-05-01", amount: 350, channel: "Auto-Debit BPI", referenceNo: "REF-BPI-66129", status: "Completed" },
  { id: "TX-649", memberId: "MEM-88219", date: "2026-04-01", amount: 350, channel: "Auto-Debit BPI", referenceNo: "REF-BPI-55902", status: "Completed" }
];

export const MOCK_INITIAL_CLAIMS: EmergencyClaim[] = [
  {
    id: "CLM-90412",
    memberId: "MEM-88219",
    memberName: "Maria Clara Santos",
    memberTier: "Silver",
    incidentType: "Accident Hospitalization",
    incidentDate: "2026-08-18",
    description: "Emergency admission following a vehicular minor accident in C5 Taguig. Required X-ray, arm splint, and overnight confinement at St. Luke's Medical Center.",
    amountRequested: 18500,
    amountApproved: 18500,
    payoutRoute: "Partner Bank API (Instant)",
    bankName: "Bank of the Philippine Islands (BPI)",
    accountMasked: "•••• 9482",
    status: "Pending",
    documents: [
      { id: "doc-1", name: "St_Lukes_ER_Admission_Summary.pdf", size: "1.8 MB", type: "application/pdf" },
      { id: "doc-2", name: "Official_Hospital_Receipt_OR771.png", size: "3.4 MB", type: "image/png" }
    ],
    submittedAt: "2026-08-19T09:24:00Z"
  },
  {
    id: "CLM-88320",
    memberId: "MEM-77104",
    memberName: "Ricardo D. Dalisay",
    memberTier: "Gold",
    incidentType: "Medical Emergency",
    incidentDate: "2026-08-15",
    description: "Acute appendectomy surgical procedure and 3-day recovery stay at Makati Medical Center.",
    amountRequested: 65000,
    amountApproved: 65000,
    payoutRoute: "Partner Bank API (Instant)",
    bankName: "BDO Unibank",
    accountMasked: "•••• 3190",
    status: "Disbursed",
    documents: [
      { id: "doc-3", name: "Surgery_Discharge_Summary.pdf", size: "2.1 MB", type: "application/pdf" },
      { id: "doc-4", name: "MakatiMed_Bill_Statement.pdf", size: "4.0 MB", type: "application/pdf" }
    ],
    submittedAt: "2026-08-16T14:10:00Z",
    reviewedAt: "2026-08-16T15:00:00Z",
    disbursedAt: "2026-08-16T15:02:18Z",
    disbursementRef: "DISB-88320-BDO-SUCCESS"
  },
  {
    id: "CLM-87119",
    memberId: "MEM-66401",
    memberName: "Elena Rostova-Cruz",
    memberTier: "Basic",
    incidentType: "Natural Disaster Relief",
    incidentDate: "2026-08-10",
    description: "Typhoon flooding damage relief assistance for residential property in Marikina City.",
    amountRequested: 12000,
    amountApproved: 12000,
    payoutRoute: "Digital Wallet Transfer",
    bankName: "GCash Wallet",
    accountMasked: "0917 ••• 8821",
    status: "Approved",
    documents: [
      { id: "doc-5", name: "Barangay_Disaster_Certificate.pdf", size: "950 KB", type: "application/pdf" }
    ],
    submittedAt: "2026-08-11T11:05:00Z",
    reviewedAt: "2026-08-12T08:30:00Z"
  },
  {
    id: "CLM-85901",
    memberId: "MEM-44912",
    memberName: "Gabriel Fernando",
    memberTier: "Silver",
    incidentType: "Accident Hospitalization",
    incidentDate: "2026-08-05",
    description: "Slip and fall injury leading to knee ligament sprain.",
    amountRequested: 24000,
    payoutRoute: "Partner Bank API (Instant)",
    bankName: "Metrobank",
    accountMasked: "•••• 4410",
    status: "Flagged",
    flagReason: "Medical invoice receipt number OR-9941 is unverified with hospital registry. Needs official stamp.",
    documents: [
      { id: "doc-6", name: "Clinic_Receipt_Draft.png", size: "1.2 MB", type: "image/png" }
    ],
    submittedAt: "2026-08-06T16:45:00Z",
    reviewedAt: "2026-08-07T10:15:00Z"
  }
];

export const MOCK_TRANSACTIONS: DisbursementTransaction[] = [
  {
    id: "TX-DISB-001",
    referenceNo: "DISB-88320-BDO-SUCCESS",
    claimId: "CLM-88320",
    memberId: "MEM-77104",
    memberName: "Ricardo D. Dalisay",
    partnerBank: "BDO Unibank",
    accountMasked: "•••• 3190",
    amount: 65000,
    status: "SUCCESS",
    timestamp: "2026-08-16T15:02:18Z",
    rawWebhookPayload: '{"event":"payout.completed","ref":"DISB-88320-BDO-SUCCESS","bank":"BDO","status":"200_OK","response_time_ms":142}'
  },
  {
    id: "TX-DISB-002",
    referenceNo: "DISB-84102-GCASH-SUCCESS",
    claimId: "CLM-84102",
    memberId: "MEM-33291",
    memberName: "Teresa Mendoza",
    partnerBank: "GCash Wallet",
    accountMasked: "0918 ••• 4492",
    amount: 15000,
    status: "SUCCESS",
    timestamp: "2026-08-14T09:12:44Z",
    rawWebhookPayload: '{"event":"payout.completed","ref":"DISB-84102-GCASH-SUCCESS","bank":"GCASH","status":"200_OK","response_time_ms":88}'
  }
];

export const MOCK_ADMIN_METRICS: AdminMetrics = {
  totalActiveMembers: 14890,
  monthlyInflows: 5211500, // ₱5,211,500
  pendingEmergencyClaims: 4,
  totalDisbursedYTD: 18450000, // ₱18,450,000
  poolHealthIndex: 99.8
};
