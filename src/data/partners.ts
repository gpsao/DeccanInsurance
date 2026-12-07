export type InsurerCategory = "All" | "General" | "Life" | "Health";

export interface PartnerInsurer {
  id: string;
  name: string;
  shortCode: string;
  category: Exclude<InsurerCategory, "All">;
  specialty: string;
}

export const PARTNER_INSURERS: PartnerInsurer[] = [
  {
    id: "lic",
    name: "Life Insurance Corporation of India",
    shortCode: "LIC",
    category: "Life",
    specialty: "Group Term Life, Pension & Individual Life",
  },
  {
    id: "hdfc-ergo",
    name: "HDFC ERGO General Insurance",
    shortCode: "HDFC ERGO",
    category: "General",
    specialty: "Corporate Property, Liability, Cyber & Health",
  },
  {
    id: "bajaj-allianz",
    name: "Bajaj Allianz General Insurance",
    shortCode: "BAJAJ ALLIANZ",
    category: "General",
    specialty: "Engineering, Marine, GMC & Motor Fleet",
  },
  {
    id: "star-health",
    name: "Star Health & Allied Insurance",
    shortCode: "STAR HEALTH",
    category: "Health",
    specialty: "Retail Family Floater & Senior Citizen Health",
  },
  {
    id: "iffco-tokio",
    name: "IFFCO-Tokio General Insurance",
    shortCode: "IFFCO-TOKIO",
    category: "General",
    specialty: "Industrial Fire, Rural Schemes & Transit",
  },
  {
    id: "reliance-general",
    name: "Reliance General Insurance",
    shortCode: "RELIANCE GEN",
    category: "General",
    specialty: "Commercial Lines, Travel & Motor",
  },
  {
    id: "united-india",
    name: "United India Insurance Co.",
    shortCode: "UNITED INDIA",
    category: "General",
    specialty: "PSU Mega Risks, Marine Hull & Engineering",
  },
  {
    id: "national-insurance",
    name: "National Insurance Co.",
    shortCode: "NATIONAL",
    category: "General",
    specialty: "Industrial Property, WC & Liability",
  },
  {
    id: "future-generali",
    name: "Future Generali India Insurance",
    shortCode: "FUTURE GEN",
    category: "General",
    specialty: "Employee Benefits & Commercial Lines",
  },
  {
    id: "universal-sompo",
    name: "Universal Sompo General Insurance",
    shortCode: "SOMPO",
    category: "General",
    specialty: "MSME Property, Health & Personal Lines",
  },
  {
    id: "raheja-qbe",
    name: "Raheja QBE General Insurance",
    shortCode: "RAHEJA QBE",
    category: "General",
    specialty: "Specialty Liability & Commercial Cover",
  },
  {
    id: "kotak-zurich",
    name: "Zurich Kotak General Insurance",
    shortCode: "ZURICH KOTAK",
    category: "General",
    specialty: "Corporate Property, Motor & Group Health",
  },
  {
    id: "bharti-axa",
    name: "Bharti AXA Life Insurance",
    shortCode: "BHARTI AXA",
    category: "Life",
    specialty: "Protection, Savings & Group Life",
  },
  {
    id: "hdfc-life",
    name: "HDFC Life (incl. erstwhile Exide Life)",
    shortCode: "HDFC LIFE",
    category: "Life",
    specialty: "Term Protection & Corporate Gratuity",
  },
];
