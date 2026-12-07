export type SolutionCategory = "corporate" | "personal" | "reinsurance";

export interface PolicyItem {
  code: string;
  name: string;
  summary: string;
  keyCovers: string[];
  idealFor: string;
}

export interface SolutionGroup {
  id: string;
  category: SolutionCategory;
  title: string;
  subtitle: string;
  description: string;
  policies: PolicyItem[];
}

export const CORPORATE_GROUPS: SolutionGroup[] = [
  {
    id: "employee-benefits",
    category: "corporate",
    title: "Employee Benefit Policies",
    subtitle: "Workforce Wellbeing & Statutory Protection",
    description:
      "Structured group health, accident, and statutory employee covers benchmarked across India's top underwriters to optimize renewal ratios and employee retention.",
    policies: [
      {
        code: "GMC",
        name: "Group Mediclaim (GMC)",
        summary: "Cashless hospitalization, maternity, day-care, and pre-existing disease coverage tailored for teams of 7 to 10,000+ employees.",
        keyCovers: ["Cashless Network Hospitals", "Floater & Buffer Options", "Maternity & Newborn Cover", "Day-care Procedures"],
        idealFor: "Startups, IT Firms, Manufacturing Plants & Corporates",
      },
      {
        code: "GPA",
        name: "Group Personal Accident (GPA)",
        summary: "24x7 worldwide protection against accidental death, permanent total/partial disability, and temporary total disability.",
        keyCovers: ["Accidental Death Benefit", "Permanent & Partial Disability", "Weekly TTD Compensation", "Education & Repatriation Grant"],
        idealFor: "Field Forces, Logistics, Plant Operators & Corporate Staff",
      },
      {
        code: "WC",
        name: "Workmen's Compensation (WC)",
        summary: "Statutory liability protection under the Employees' Compensation Act for occupational injuries, diseases, and medical costs.",
        keyCovers: ["Statutory Liability Indemnity", "Occupational Disease Extension", "Contract Labor Coverage", "Medical Expenses Add-on"],
        idealFor: "Factories, Construction Sites, Warehouses & Contractors",
      },
      {
        code: "GTL",
        name: "Group Term Life (GTL)",
        summary: "Tax-efficient life assurance delivering financial security to employees' families, including EDLI-in-lieu structures.",
        keyCovers: ["Flat or Graded Sum Assured", "EDLI Replacement Option", "Critical Illness Rider", "Terminal Illness Payout"],
        idealFor: "All Registered Employers Seeking Statutory & Retention Benefits",
      },
    ],
  },
  {
    id: "fire-transport",
    category: "corporate",
    title: "Fire, Property & Marine Transit",
    subtitle: "Physical Asset & Supply Chain Continuity",
    description:
      "Comprehensive indemnity for plants, warehouses, inventory, business interruption, and domestic/international cargo movements.",
    policies: [
      {
        code: "FIRE",
        name: "Standard Fire & Special Perils / Bharat Sookshma & Laghu",
        summary: "Protection for industrial buildings, plant & machinery, and stocks against fire, lightning, explosion, storm, flood, and STFI perils.",
        keyCovers: ["Fire & Explosion", "Storm, Tempest & Flood (STFI)", "Earthquake & Terrorism Add-on", "Escalation & Reinstatement Value"],
        idealFor: "Manufacturing Facilities, Offices, Retail Chains & Godowns",
      },
      {
        code: "LOP",
        name: "Consequential Loss (Fire LOP / Business Interruption)",
        summary: "Protects gross profit, standing charges, and increased cost of working when insured physical damage halts operations.",
        keyCovers: ["Loss of Gross Profit", "Standing Fixed Charges", "Suppliers' & Customers' Premises", "Auditor Fees"],
        idealFor: "Continuous-Process Industries & Revenue-Critical Sites",
      },
      {
        code: "MARINE",
        name: "Marine Cargo & Transit Insurance",
        summary: "Single-voyage, annual open policies, and Sales Turnover (STOP) covers for imports, exports, and inland transit.",
        keyCovers: ["ICC (A), (B), (C) Clauses", "Inland Rail/Road Transit", "Duty & Increased Value Cover", "War & SRCC Extensions"],
        idealFor: "Exporters, Importers, Distributors & EPC Suppliers",
      },
    ],
  },
  {
    id: "liability",
    category: "corporate",
    title: "Specialty & Liability Insurance",
    subtitle: "Balance-Sheet, Boardroom & Third-Party Defense",
    description:
      "Custom-worded casualty and financial lines shielding corporate balance sheets, directors, and professional practices against legal claims.",
    policies: [
      {
        code: "PI",
        name: "Professional Indemnity (E&O)",
        summary: "Covers defense costs and damages arising from alleged errors, omissions, or negligence in professional services.",
        keyCovers: ["Legal Defense Costs", "Breach of Confidentiality", "Loss of Documents", "Retroactive Continuity"],
        idealFor: "IT/SaaS Firms, Architects, Engineers, Doctors & Consultants",
      },
      {
        code: "PPL",
        name: "Public, Product & Third-Party Liability",
        summary: "Indemnity for bodily injury or property damage suffered by third parties at business premises or from distributed products.",
        keyCovers: ["Premises & Operations", "Product Recall & Export Territory", "Sudden & Accidental Pollution", "Employer's Liability"],
        idealFor: "Pharma, Auto Ancillaries, Food Processing & Hospitality",
      },
      {
        code: "D&O / CYBER",
        name: "Directors & Officers (D&O) & Cyber Risk",
        summary: "Protects board leadership against fiduciary claims and organizations against ransomware, data breaches, and DPDP regulatory fallout.",
        keyCovers: ["Side A/B/C D&O Cover", "Ransomware & Extortion", "Forensic & Notification Costs", "Regulatory Defense"],
        idealFor: "Funded Startups, Listed/Unlisted Boards & Digital Enterprises",
      },
    ],
  },
  {
    id: "engineering",
    category: "corporate",
    title: "Engineering & Project Insurance",
    subtitle: "Infrastructure, Erection & Machinery Resilience",
    description:
      "Specialized technical underwriting for greenfield projects, heavy machinery, power plants, and turnkey infrastructure contracts.",
    policies: [
      {
        code: "CAR / EAR",
        name: "Contractors All Risk (CAR) & Erection All Risk (EAR)",
        summary: "All-risk protection during civil construction, plant erection, testing, and commissioning, including third-party liability.",
        keyCovers: ["Contract Works & Materials", "Testing & Commissioning", "Maintenance Period Extension", "Surrounding Property Cover"],
        idealFor: "EPC Contractors, Infrastructure Developers & Real Estate",
      },
      {
        code: "MBD / BPP",
        name: "Machinery Breakdown & Boiler/Pressure Plant",
        summary: "Indemnifies sudden and unforeseen physical breakdown of critical mechanical, electrical, and pressurized equipment.",
        keyCovers: ["Internal Mechanical Failure", "Short-Circuit & Burnout", "Boiler Explosion/Collapse", "Air Freight & Express Overtime"],
        idealFor: "Process Plants, Cold Storages, Textiles & Healthcare Centers",
      },
      {
        code: "ALOP / MLOP / EEI",
        name: "ALOP, MLOP, EEI & Deterioration of Stock (DOS)",
        summary: "Project delay protection (Advance Loss of Profit), Machinery LOP, Electronic Equipment Insurance, and refrigerated stock spoilage.",
        keyCovers: ["Delay in Start-Up (ALOP)", "Machinery Loss of Profit", "Medical/Lab Electronic Assets", "Cold-Chain Stock Spoilage"],
        idealFor: "Power Projects, Hospitals, Data Centers & Food Cold Chains",
      },
    ],
  },
];

export const PERSONAL_POLICIES: PolicyItem[] = [
  {
    code: "MEDICLAIM",
    name: "Family Floater & Individual Mediclaim",
    summary: "Curated health policies with zero room-rent caps, restoration benefits, and transparent cashless claim support.",
    keyCovers: ["No Room-Rent Sub-limits", "100% Sum Insured Restoration", "Super Top-Up Structuring", "Senior Citizen Plans"],
    idealFor: "Individuals, Young Families & Dependent Parents",
  },
  {
    code: "LIFE",
    name: "Term Life & Income Protection",
    summary: "High-sum-assured pure term protection and structured legacy plans from India's highest claim-settlement life insurers.",
    keyCovers: ["Pure Term Protection", "Accidental & Critical Illness Riders", "MWP Act Structuring", "Whole-Life Options"],
    idealFor: "Primary Earners, Business Owners & Mortgage Holders",
  },
  {
    code: "MOTOR",
    name: "Comprehensive Private Motor & Two-Wheeler",
    summary: "Bumper-to-bumper zero-depreciation covers with engine protection, consumables, and roadside assistance.",
    keyCovers: ["Zero Depreciation", "Engine & Gearbox Shield", "Return to Invoice", "Cashless Garage Network"],
    idealFor: "Private Car, EV & Two-Wheeler Owners",
  },
  {
    code: "HOME",
    name: "Homeowner & High-Value Contents",
    summary: "All-risk protection for apartment structures, interiors, appliances, and personal valuables against fire, flood, and burglary.",
    keyCovers: ["Structure & Reinstatement", "Burglary & Theft", "Electronic Appliances", "Alternative Accommodation"],
    idealFor: "Homeowners, Tenants & Luxury Residences",
  },
  {
    code: "PA",
    name: "Personal Accident & Global Travel",
    summary: "24x7 disability income replacement, fracture care, and Schengen/worldwide medical travel coverage.",
    keyCovers: ["Permanent & Temporary Disability", "Medical Evacuation", "Flight Delay & Baggage Loss", "Adventure Sports Option"],
    idealFor: "Frequent Flyers, Professionals & Self-Employed Individuals",
  },
];

export const REINSURANCE_SERVICES = [
  {
    code: "FAC",
    title: "Facultative Reinsurance Placements",
    description:
      "Bespoke single-risk capacity placement for mega infrastructure, petrochemical, aviation, and distressed commercial risks across domestic and international markets.",
    highlights: [
      "Proportional & Non-Proportional Facultative Structuring",
      "Access to GIC Re, Lloyd's & International Rated Markets",
      "Technical Underwriting Submissions & PML Modeling",
    ],
  },
  {
    code: "TREATY",
    title: "Treaty Reinsurance Structuring",
    description:
      "Portfolio-level Quota Share, Surplus, Excess of Loss (XoL), and Catastrophe treaty advisory designed to optimize capital efficiency and solvency.",
    highlights: [
      "Quota Share, Surplus & Catastrophe XoL Design",
      "Portfolio Actuarial & Loss-Ratio Diagnostics",
      "Cross-Border Wordings & Slip Compliance",
    ],
  },
  {
    code: "ADVISORY",
    title: "External Think-Tank & Risk Consultancy",
    description:
      "Independent enterprise risk management (ERM), portfolio benchmarking, pre-underwriting plant inspections, and Government/Rural scheme leadership.",
    highlights: [
      "Unbiased Multi-Insurer Gap & Wordings Audit",
      "Urban & Rural Government Insurance Scheme Execution",
      "Dedicated Pre-Loss Risk Engineering Surveys",
    ],
  },
];

export interface ClaimChecklist {
  category: string;
  slaTarget: string;
  documents: string[];
}

export const CLAIMS_CHECKLISTS: ClaimChecklist[] = [
  {
    category: "Group & Retail Health (Mediclaim)",
    slaTarget: "Cashless pre-auth in 4–6 hrs; Reimbursement review in 7–15 working days",
    documents: [
      "Duly signed Claim Form (Part A & Part B)",
      "Discharge Summary & Detailed Hospital Final Bill with breakup",
      "Original Diagnostic Reports, Prescriptions & Pharmacy Bills",
      "Photo ID, Policy/TPA E-Card & Cancelled Cheque for NEFT",
    ],
  },
  {
    category: "Fire, Property & Engineering Claims",
    slaTarget: "Immediate surveyor mobilization within 24–48 hrs of intimation",
    documents: [
      "Immediate Loss Intimation with Estimated Quantum",
      "Fire Brigade Report / Police Panchnama (where applicable)",
      "Asset Register, Purchase Invoices & Repair/Replacement Quotations",
      "Stock Statements, Books of Accounts & Incident Photographs",
    ],
  },
  {
    category: "Marine Cargo & Transit Claims",
    slaTarget: "Joint inspection & carrier monetary notice within statutory window",
    documents: [
      "Original Insurance Certificate / Policy Copy",
      "Bill of Lading / Lorry Receipt (LR) / Airway Bill & Commercial Invoice",
      "Damage / Short-Delivery Certificate & Monetary Claim Letter on Carrier",
      "Survey Report & Salvage Realization Statement",
    ],
  },
  {
    category: "Motor Own Damage & Accident",
    slaTarget: "Cashless garage inspection within 24 hrs; Fast-track settlement",
    documents: [
      "Copy of Registration Certificate (RC) & Valid Driving License",
      "Filled Motor Claim Form & Policy Copy",
      "Repair Estimate from Authorized / Network Workshop",
      "FIR / Spot Panchnama (mandatory for theft or third-party injury)",
    ],
  },
];
