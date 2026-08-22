import {
  MemberKYC,
  EmergencyClaim,
  DisbursementTransaction,
  AdminMetrics,
  ContributionRecord,
  ClaimStatus
} from "../types";
import {
  MOCK_INITIAL_MEMBER,
  MOCK_INITIAL_CLAIMS,
  MOCK_CONTRIBUTIONS,
  MOCK_TRANSACTIONS,
  MOCK_ADMIN_METRICS,
  MOCK_MEMBERS_LIST
} from "./seedData";

type ServiceListener = () => void;

class MockService {
  private member: MemberKYC = { ...MOCK_INITIAL_MEMBER };
  private membersList: MemberKYC[] = [...MOCK_MEMBERS_LIST];
  private claims: EmergencyClaim[] = [...MOCK_INITIAL_CLAIMS];
  private contributions: ContributionRecord[] = [...MOCK_CONTRIBUTIONS];
  private transactions: DisbursementTransaction[] = [...MOCK_TRANSACTIONS];
  private metrics: AdminMetrics = { ...MOCK_ADMIN_METRICS };
  private listeners: Set<ServiceListener> = new Set();

  public subscribe(listener: ServiceListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((fn) => fn());
  }

  // ==========================================
  // MEMBER KYC & PROFILE
  // ==========================================

  /**
   * BACKEND (Server Endpoint): GET /api/v1/member/me
   * Authorization: Bearer <jwt_token>
   * Returns current authenticated member's KYC and coverage profile.
   */
  public getMember(): MemberKYC {
    return this.member;
  }

  /**
   * BACKEND (Server Endpoint): GET /api/v1/admin/members
   * Returns list of registered members with dues status, credit score, and KYC verification status.
   */
  public getMemberList(): MemberKYC[] {
    return this.membersList;
  }

  /**
   * BACKEND (Server Endpoint): POST /api/v1/admin/members/:id/approve
   * Approves a member's KYC submission and activates their membership.
   */
  public approveMemberKYC(memberId: string): MemberKYC | null {
    const mem = this.membersList.find((m) => m.id === memberId);
    if (!mem) return null;

    mem.status = "Good Standing";
    mem.kycVerificationStatus = "Verified";

    if (mem.id === this.member.id) {
      this.member.status = "Good Standing";
      this.member.kycVerificationStatus = "Verified";
    }

    this.metrics.totalActiveMembers += 1;
    this.notify();
    return mem;
  }

  /**
   * BACKEND (Server Endpoint): POST /api/v1/admin/members/:id/reject
   */
  public rejectMemberKYC(memberId: string, reason: string): MemberKYC | null {
    const mem = this.membersList.find((m) => m.id === memberId);
    if (!mem) return null;

    mem.status = "Grace Period";
    mem.kycVerificationStatus = "Rejected";

    this.notify();
    return mem;
  }

  /**
   * BACKEND (Server Endpoint): POST /api/v1/member/onboard
   * Body: Omit<MemberKYC, "id" | "status" | "totalContributions" | "availableAllowance">
   * Registers a new member, generates membership ID, and initializes digital passbook in Pending Approval state.
   */
  public registerMember(newKYC: Partial<MemberKYC>): MemberKYC {
    const id = `MEM-${Math.floor(10000 + Math.random() * 90000)}`;
    const created: MemberKYC = {
      id,
      fullName: newKYC.fullName || "New Member",
      email: newKYC.email || "",
      phone: newKYC.phone || "",
      address: newKYC.address || "",
      idType: newKYC.idType || "Philippine National ID",
      idNumber: newKYC.idNumber || "",
      tier: newKYC.tier || "Silver",
      beneficiaryName: newKYC.beneficiaryName || "",
      beneficiaryRelation: newKYC.beneficiaryRelation || "Family",
      partnerBank: newKYC.partnerBank || "BPI",
      bankAccountNumber: newKYC.bankAccountNumber || "•••• 0000",
      status: "Pending Approval",
      joinedDate: new Date().toISOString().split("T")[0],
      totalContributions: newKYC.tier === "Gold" ? 750 : newKYC.tier === "Silver" ? 350 : 150,
      availableAllowance: newKYC.tier === "Gold" ? 200000 : newKYC.tier === "Silver" ? 80000 : 30000,
      qrCodeSeed: `DREAMCARE-${id}-PENDING`,
      duesStatus: "Up to Date",
      advancedPayments: 0,
      creditScore: 750,
      kycVerificationStatus: "Pending Approval"
    };

    this.member = created;
    this.membersList.unshift(created);
    this.metrics.monthlyInflows += created.totalContributions;

    // Add initial payment contribution
    this.contributions.unshift({
      id: `TX-FIRST-${Math.floor(100 + Math.random() * 900)}`,
      memberId: id,
      date: created.joinedDate,
      amount: created.totalContributions,
      channel: `Auto-Debit ${created.partnerBank}`,
      referenceNo: `REF-${created.partnerBank}-${Math.floor(10000 + Math.random() * 90000)}`,
      status: "Completed"
    });

    this.notify();
    return created;
  }

  // ==========================================
  // MEMBER CONTRIBUTIONS & LEDGER
  // ==========================================

  /**
   * BACKEND (Server Endpoint): GET /api/v1/member/contributions
   * Query params: memberId, page, limit
   * Returns list of member payment ledger records.
   */
  public getContributions(): ContributionRecord[] {
    return this.contributions;
  }

  // ==========================================
  // EMERGENCY CLAIMS PIPELINE
  // ==========================================

  /**
   * BACKEND (Server Endpoint): GET /api/v1/claims
   * Query params: status, memberId
   * Returns active/historical emergency claims.
   */
  public getClaims(): EmergencyClaim[] {
    return this.claims;
  }

  public getMemberClaims(): EmergencyClaim[] {
    return this.claims.filter((c) => c.memberId === this.member.id);
  }

  /**
   * BACKEND (Server Endpoint): POST /api/v1/claims/submit
   * Content-Type: multipart/form-data
   * Payload: incident info + attached receipt files.
   */
  public submitClaim(payload: {
    incidentType: EmergencyClaim["incidentType"];
    incidentDate: string;
    description: string;
    amountRequested: number;
    payoutRoute: EmergencyClaim["payoutRoute"];
    bankName: string;
    accountMasked: string;
    documents: EmergencyClaim["documents"];
  }): EmergencyClaim {
    const claimId = `CLM-${Math.floor(80000 + Math.random() * 10000)}`;
    const newClaim: EmergencyClaim = {
      id: claimId,
      memberId: this.member.id,
      memberName: this.member.fullName,
      memberTier: this.member.tier,
      incidentType: payload.incidentType,
      incidentDate: payload.incidentDate,
      description: payload.description,
      amountRequested: payload.amountRequested,
      amountApproved: payload.amountRequested,
      payoutRoute: payload.payoutRoute,
      bankName: payload.bankName,
      accountMasked: payload.accountMasked,
      status: "Submitted",
      documents: payload.documents,
      submittedAt: new Date().toISOString()
    };

    this.claims.unshift(newClaim);
    this.metrics.pendingEmergencyClaims += 1;
    this.notify();

    // Simulate auto status change to "Under Review" after 3s
    setTimeout(() => {
      this.updateClaimStatus(claimId, "Under Review");
    }, 3000);

    return newClaim;
  }

  /**
   * BACKEND (Server Endpoint): PATCH /api/v1/admin/claims/:id/status
   * Body: { status: ClaimStatus, flagReason?: string, rejectionReason?: string }
   * Internal admin workflow status updater.
   */
  public updateClaimStatus(claimId: string, status: ClaimStatus, details?: { flagReason?: string; rejectionReason?: string }) {
    const index = this.claims.findIndex((c) => c.id === claimId);
    if (index !== -1) {
      const current = this.claims[index];
      const prevStatus = current.status;

      this.claims[index] = {
        ...current,
        status,
        reviewedAt: new Date().toISOString(),
        ...(details?.flagReason ? { flagReason: details.flagReason } : {}),
        ...(details?.rejectionReason ? { rejectionReason: details.rejectionReason } : {})
      };

      if (prevStatus === "Pending" && status !== "Pending") {
        this.metrics.pendingEmergencyClaims = Math.max(0, this.metrics.pendingEmergencyClaims - 1);
      }

      this.notify();
    }
  }

  /**
   * BACKEND (Server Endpoint): POST /api/v1/admin/claims/:id/disburse
   * Triggers automated Partner Bank Webhook Payout API.
   * Body: { claimId: string, approvedAmount: number }
   * Returns: { referenceNo: string, bankStatus: "200_OK" }
   */
  public disburseClaimToBank(claimId: string): { transaction: DisbursementTransaction; claim: EmergencyClaim } | null {
    const claim = this.claims.find((c) => c.id === claimId);
    if (!claim) return null;

    const amount = claim.amountApproved || claim.amountRequested;
    const bankCode = claim.bankName.includes("BPI")
      ? "BPI"
      : claim.bankName.includes("BDO")
      ? "BDO"
      : claim.bankName.includes("GCash")
      ? "GCASH"
      : "BANK";

    const refNo = `DISB-${claim.id.replace("CLM-", "")}-${bankCode}-SUCCESS`;
    const now = new Date().toISOString();

    const transaction: DisbursementTransaction = {
      id: `TX-DISB-${Math.floor(100 + Math.random() * 900)}`,
      referenceNo: refNo,
      claimId: claim.id,
      memberId: claim.memberId,
      memberName: claim.memberName,
      partnerBank: claim.bankName,
      accountMasked: claim.accountMasked,
      amount: amount,
      status: "SUCCESS",
      timestamp: now,
      rawWebhookPayload: JSON.stringify(
        {
          event: "partner_bank.disbursement.completed",
          reference_no: refNo,
          partner_bank: claim.bankName,
          account_destination: claim.accountMasked,
          amount_php: amount,
          status_code: 200,
          response_message: "Direct Settlement Verified by Partner Bank Switch",
          timestamp: now
        },
        null,
        2
      )
    };

    // Update claim state to Disbursed
    claim.status = "Disbursed";
    claim.disbursedAt = now;
    claim.disbursementRef = refNo;

    // Update member allowance and global metrics
    if (claim.memberId === this.member.id) {
      this.member.availableAllowance = Math.max(0, this.member.availableAllowance - amount);
    }
    this.metrics.totalDisbursedYTD += amount;
    this.metrics.pendingEmergencyClaims = Math.max(0, this.metrics.pendingEmergencyClaims - 1);

    this.transactions.unshift(transaction);
    this.notify();

    return { transaction, claim };
  }

  // ==========================================
  // EXECUTIVE & ADMIN METRICS
  // ==========================================

  /**
   * BACKEND (Server Endpoint): GET /api/v1/admin/metrics
   * Returns executive real-time dashboard KPIs.
   */
  public getAdminMetrics(): AdminMetrics {
    return this.metrics;
  }

  /**
   * BACKEND (Server Endpoint): GET /api/v1/admin/transactions
   * Returns audit log stream of partner bank disbursements.
   */
  public getTransactions(): DisbursementTransaction[] {
    return this.transactions;
  }
}

export const mockService = new MockService();
