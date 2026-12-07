export interface OfficeLocation {
  id: "pune" | "mumbai" | "bengaluru";
  city: string;
  badge: string;
  addressLines: string[];
  state: string;
  pinCode: string;
  phone: string;
  telHref: string;
  hours: string;
  mapQuery: string;
}

export const COMPANY_CONFIG = {
  legalName: "Deccan Insurance & Reinsurance Brokers Pvt. Ltd.",
  shortName: "Deccan Insurance",
  tagline: "360° Risk Protection. Unwavering Claims Advocacy.",
  websiteUrl: "https://www.deccaninsurancebrokers.com",
  foundedYear: 2002,
  foundedLabel: "January 2002",
  cin: "U67200MH2002PTC137763",
  irdai: {
    regNo: "178",
    category: "Composite Insurance & Reinsurance Broker",
    authority: "Insurance Regulatory and Development Authority of India (IRDAI)",
    regulations: "IRDAI (Insurance Brokers) Regulations, 2018",
    // Configurable before production deployment: update exact renewal cycle dates from certificate
    validityStatus: "Active Composite Broker License (Verify certificate validity dates in company config)",
    principalOfficer: {
      name: "Ravi Shankar Krishna Paikakode",
      designation: "Principal Officer",
    },
    solicitationNotice:
      "Insurance is the subject matter of solicitation. For more details on risk factors, terms, and conditions, please read the sales brochure and policy wording carefully before concluding a sale.",
  },
  // Configurable operational & statutory contact channels
  emails: {
    general: "advisory@deccaninsurancebrokers.com",
    claims: "claims@deccaninsurancebrokers.com",
    grievance: "grievance@deccaninsurancebrokers.com",
    privacy: "privacy@deccaninsurancebrokers.com",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/deccan-insurance-&-reinsurance-brokers-pvt.-ltd./",
  },
  metrics: [
    {
      value: 24,
      suffix: "+",
      label: "Years of Institutional Heritage",
      sublabel: "Established in January 2002",
    },
    {
      value: 2500,
      suffix: "+",
      label: "Businesses Insured",
      sublabel: "MSMEs to Large Enterprises",
    },
    {
      value: 100000,
      suffix: "+",
      label: "Individuals Protected",
      sublabel: "Health, Life & Personal Lines",
    },
    {
      value: 10000,
      prefix: "₹",
      suffix: " Cr+",
      label: "Assets Insured Yearly",
      sublabel: "Industrial, Marine & Commercial",
    },
  ],
  offices: [
    {
      id: "pune",
      city: "Pune",
      badge: "Corporate & Advisory Hub",
      addressLines: ["201, Mont Vert Zenith", "Baner Road, Baner"],
      state: "Maharashtra",
      pinCode: "411045",
      phone: "+91 99703 91013",
      telHref: "tel:+919970391013",
      hours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
      mapQuery: "201+Mont+Vert+Zenith+Baner+Road+Pune+411045",
    },
    {
      id: "mumbai",
      city: "Mumbai",
      badge: "Financial & Reinsurance Desk",
      addressLines: ["E-9, 6th Floor, Everest Tardeo", "Tardeo"],
      state: "Maharashtra",
      pinCode: "400034",
      phone: "+91 77389 45015",
      telHref: "tel:+917738945015",
      hours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
      mapQuery: "Everest+Tardeo+Tardeo+Mumbai+400034",
    },
    {
      id: "bengaluru",
      city: "Bengaluru",
      badge: "South India Operations",
      addressLines: [
        "New No. 10 (Old No. 1269), Prashanth Nagar Main Road Cross",
        "Near KHB Colony Bus Stop, Magadi Main Road, Govindraj Nagar Ward",
      ],
      state: "Karnataka",
      pinCode: "560079",
      phone: "080-2310 2970",
      telHref: "tel:+918023102970",
      hours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
      mapQuery: "Prashanth+Nagar+Magadi+Main+Road+Bengaluru+560079",
    },
  ] satisfies OfficeLocation[],
  bimaBharosa: {
    portalUrl: "https://bimabharosa.irdai.gov.in",
    tollFree: ["155255", "1800 4254 732"],
    email: "complaints@irdai.gov.in",
  },
  complianceLastUpdated: "December 2026",
} as const;
