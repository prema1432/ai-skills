export const INDIA_RESEARCH_PIPELINE = [
  {
    id: "rd-1",
    molecule: "BLP-402 Thermostable Semaglutide Oral",
    phase: "Phase III · CDSCO",
    focus: "Metabolic & Type 2 Diabetes",
    site: "Hyderabad Genome Valley",
    summary: "Novel permeation-enhancer tablet engineered for stability up to 35°C ambient Indian storage.",
  },
  {
    id: "rd-2",
    molecule: "BLP-118 Biosimilar Pembrolizumab",
    phase: "Bioequivalence PK Study",
    focus: "Immuno-Oncology",
    site: "Hyderabad Biologics R&D",
    summary: "High-yield CHO cell line delivering accessible checkpoint inhibitor therapy for Indian cancer centers.",
  },
  {
    id: "rd-3",
    molecule: "BLP-709 Pediatric Fixed-Dose TB Dispersible",
    phase: "WHO Prequalification",
    focus: "Public Health Infectious Disease",
    site: "Pune Formulation Lab",
    summary: "Taste-masked child-friendly water-dispersible tablets eliminating crushed-pill dosing errors.",
  },
];

export const INDIA_FACILITIES = [
  {
    name: "Hyderabad Genome Valley Biologics Campus",
    focus: "Recombinant Insulin, mAbs & Lyophilized Injectables",
    capacity: "28M Sterile Vials & Pens / Year",
    compliance: "WHO-GMP · EU Annex-1 · CDSCO",
  },
  {
    name: "Bhiwandi Oral Solid Dosage (OSD) Plant",
    focus: "Bilayer Sustained-Release Tablets & Capsules",
    capacity: "1.4 Billion Tablets / Year",
    compliance: "WHO-GMP · NABL Analytical Lab",
  },
  {
    name: "Pune Blow-Fill-Seal & Critical Care Unit",
    focus: "Nebuliser Respules & ICU Cephalosporin Vials",
    capacity: "65M Respules & 14M Vials / Year",
    compliance: "ISO 13485 · WHO-GDP Cold Vault",
  },
];

export const INDIA_QA_CONTROLS = [
  { stage: "Raw API Quarantine", metric: "100% HPLC & FTIR Identity", standard: "IP / USP / EP Monographs" },
  { stage: "In-Process Sterility", metric: "0.22 Micron Dual Filtration", standard: "ISO Class 5 Isolator Lines" },
  { stage: "Accelerated Stability", metric: "40°C / 75% RH Zone IVb", standard: "ICH India Climatic Zone" },
  { stage: "Batch QR Serialization", metric: "Zero Counterfeit Tolerance", standard: "GS1 Digital Link Ledger" },
];
