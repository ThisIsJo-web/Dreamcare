# Backend Integration & Server Folder Architecture

This directory is reserved for server-side handlers, Database ORM (e.g. Prisma / Drizzle / Supabase), and API Route definitions when connecting the frontend PoC to a production backend service.

---

## REST API Endpoint Contracts

### 1. Member KYC & Account Management
- **`GET /api/v1/member/me`**
  - **Auth**: `Bearer <JWT_TOKEN>`
  - **Response**: `MemberKYC`
  - **Frontend Caller**: `mockService.getMember()` in [`app/mock/mockService.ts`](file:///c:/dev/Funsies/dreamcare_portfolio/app/mock/mockService.ts)

- **`POST /api/v1/member/onboard`**
  - **Body**: `{ fullName, email, phone, address, idType, idNumber, tier, beneficiaryName, beneficiaryRelation, partnerBank, bankAccountNumber }`
  - **Response**: Created `MemberKYC` object + JWT
  - **Frontend Caller**: `mockService.registerMember()` in [`app/mock/mockService.ts`](file:///c:/dev/Funsies/dreamcare_portfolio/app/mock/mockService.ts)

- **`GET /api/v1/member/contributions`**
  - **Query**: `?memberId=MEM-88219&limit=20`
  - **Response**: `ContributionRecord[]`
  - **Frontend Caller**: `mockService.getContributions()` in [`app/mock/mockService.ts`](file:///c:/dev/Funsies/dreamcare_portfolio/app/mock/mockService.ts)

---

### 2. Emergency Claims & Receipt Upload Pipeline
- **`GET /api/v1/claims`**
  - **Query**: `?status=PENDING&memberId=MEM-88219`
  - **Response**: `EmergencyClaim[]`
  - **Frontend Caller**: `mockService.getClaims()` in [`app/mock/mockService.ts`](file:///c:/dev/Funsies/dreamcare_portfolio/app/mock/mockService.ts)

- **`POST /api/v1/claims/submit`**
  - **Content-Type**: `multipart/form-data`
  - **Payload**: `{ incidentType, incidentDate, description, amountRequested, payoutRoute, bankName, accountMasked, documents: File[] }`
  - **Response**: Created `EmergencyClaim` with status `"Submitted"`
  - **Frontend Caller**: `mockService.submitClaim()` in [`app/mock/mockService.ts`](file:///c:/dev/Funsies/dreamcare_portfolio/app/mock/mockService.ts)

---

### 3. Executive Admin & Partner Bank Webhooks
- **`POST /api/v1/admin/claims/:id/disburse`**
  - **Auth**: `Bearer <ADMIN_JWT>`
  - **Body**: `{ claimId: string, approvedAmount: number }`
  - **Action**: Invokes external Partner Bank Switch API (e.g. BPI / BDO / GCash Payout API)
  - **Response**: `{ transaction: DisbursementTransaction, claim: EmergencyClaim }`
  - **Frontend Caller**: `mockService.disburseClaimToBank()` in [`app/mock/mockService.ts`](file:///c:/dev/Funsies/dreamcare_portfolio/app/mock/mockService.ts)

- **`POST /api/v1/bank/webhook/payout-callback`**
  - **Payload**: Bank callback JSON payload signed with HMAC signature
  - **Action**: Updates claim status to `"Disbursed"` and broadcasts WebSocket notification to member.

---

## Real-Time WebSocket Topics
- **`ws://api.dreamcare.ph/ws/claims/:claimId`**
  - Real-time updates for claim timeline state (`Submitted` -> `Under Review` -> `Approved` -> `Disbursed`).
