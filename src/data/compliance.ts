import { COMPANY_CONFIG } from "@/config/company";

export const GRIEVANCE_TIERS = [
  {
    tier: "Level 1",
    title: "Dedicated Client Service & Branch Desk",
    sla: "Acknowledgment within 3 working days • Target resolution within 7 working days",
    description:
      "Raise any servicing, policy endorsement, or claims escalation directly with your assigned relationship advisor or regional branch desk in Pune, Mumbai, or Bengaluru.",
    channels: [
      `Email: ${COMPANY_CONFIG.emails.general}`,
      `Pune Desk: ${COMPANY_CONFIG.offices[0].phone}`,
      `Mumbai Desk: ${COMPANY_CONFIG.offices[1].phone}`,
      `Bengaluru Desk: ${COMPANY_CONFIG.offices[2].phone}`,
    ],
  },
  {
    tier: "Level 2",
    title: "Principal Officer & Grievance Redressal Officer (GRO)",
    sla: "Final written response within 14 calendar days of complaint registration",
    description:
      "If a Level 1 response is unsatisfactory or unresolved after 7 working days, escalate directly to our Principal Officer / Grievance Redressal Officer referencing your ticket ID.",
    channels: [
      `Officer: ${COMPANY_CONFIG.irdai.principalOfficer.name} (${COMPANY_CONFIG.irdai.principalOfficer.designation})`,
      `Grievance Email: ${COMPANY_CONFIG.emails.grievance}`,
      `Registered Correspondence: 201, Mont Vert Zenith, Baner Road, Pune – 411045`,
    ],
  },
  {
    tier: "Level 3",
    title: "IRDAI Bima Bharosa & Insurance Ombudsman",
    sla: "Statutory escalation if unresolved after 14 days or dissatisfied with broker resolution",
    description:
      "Policyholders retain full statutory rights to register complaints on the Insurance Regulatory and Development Authority of India (IRDAI) Bima Bharosa portal or approach the jurisdictional Insurance Ombudsman.",
    channels: [
      `Bima Bharosa Portal: ${COMPANY_CONFIG.bimaBharosa.portalUrl}`,
      `IRDAI Toll-Free: ${COMPANY_CONFIG.bimaBharosa.tollFree.join(" / ")}`,
      `IRDAI Email: ${COMPANY_CONFIG.bimaBharosa.email}`,
    ],
  },
];

export const OMBUDSMAN_CENTERS = [
  {
    region: "Pune (Maharashtra excl. Mumbai Metro)",
    address: "Jeevan Darshan Bldg., 3rd Floor, C.T.S. Nos. 195 to 198, N.C. Kelkar Road, Narayan Peth, Pune – 411030",
    jurisdiction: "Pune, Rest of Maharashtra (excl. Mumbai MMR)",
  },
  {
    region: "Mumbai (Mumbai Metro Region)",
    address: "3rd Floor, Jeevan Seva Annexe, S. V. Road, Santacruz (W), Mumbai – 400054",
    jurisdiction: "Mumbai Metropolitan Region & Goa",
  },
  {
    region: "Bengaluru (Karnataka)",
    address: "Jeevan Soudha Building, PID No. 57-27-N-19, Ground Floor, 19/19, 24th Main Road, JP Nagar 1st Phase, Bengaluru – 560078",
    jurisdiction: "State of Karnataka",
  },
];

export const DPDP_RIGHTS = [
  {
    title: "Right to Access Information",
    detail: "Request a summary of personal data processed by Deccan Insurance, the processing purpose, and insurers/TPAs with whom it was shared.",
  },
  {
    title: "Right to Correction & Erasure",
    detail: "Seek correction of inaccurate policy/KYC details or erasure of personal data no longer required for statutory IRDAI record retention.",
  },
  {
    title: "Right to Withdraw Consent",
    detail: "Withdraw marketing or non-statutory processing consent at any time via our Privacy Desk without affecting prior lawful placements.",
  },
  {
    title: "Right of Grievance Redressal & Nomination",
    detail: "Escalate privacy concerns to our Data Protection Officer or nominate an authorized representative in accordance with Section 14 of the DPDP Act, 2023.",
  },
];
