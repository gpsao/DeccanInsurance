# Deccan Insurance & Reinsurance Brokers Pvt. Ltd.

Redesigned corporate, personal, reinsurance, and regulatory-compliant web platform for **Deccan Insurance & Reinsurance Brokers Pvt. Ltd.** (IRDAI Reg. No. 178 • Composite Insurance & Reinsurance Broker • Est. 2002).

## Tech Stack
- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`)
- **Validation & Testing:** Zod, Vitest, ESLint
- **Motion & Icons:** Framer Motion, Lucide React

## Key Features
- **Practice Areas:** Corporate Insurance (Employee Benefits, Fire & Marine, Liability, Engineering), Personal Insurance, Reinsurance & Advisory, and 24×7 Claims Advocacy.
- **Interactive Tools:** Sector Risk Playbooks, Employee Benefits (GMC/GPA/GTL) Program Estimator, 3-Step Quote & Risk Assessment Wizard (`/quote`), Claims Intimation (`/claims-support`), and Grievance Ticket Registration (`/grievance-redressal`).
- **Indian Regulatory & Compliance Suite:** Compliance Hub (`/compliance`), IRDAI Disclosures (`/irdai-disclosures`), DPDP Act 2023 Privacy Policy (`/privacy-policy`), 3-Tier Grievance Redressal & Bima Bharosa escalation (`/grievance-redressal`), Terms of Use (`/terms-of-use`), Cookie Policy + Consent Preferences (`/cookie-policy`), and Solicitation Disclaimer (`/disclaimer`).
- **Validated Intake APIs:** `/api/leads`, `/api/claims`, and `/api/grievances` with Zod validation, honeypot protection, and optional `WEBHOOK_URL` forwarding.

## Getting Started

```bash
npm install
npm run dev
```

For production LAN hosting:

```bash
npm run build
npm run start:lan
```

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run test
npm run build
```

## Pre-Production Configuration
Review and update statutory contact emails and IRDAI license certificate validity dates in `src/config/company.ts`, and optionally configure `WEBHOOK_URL` in your deployment environment for CRM/email delivery.
