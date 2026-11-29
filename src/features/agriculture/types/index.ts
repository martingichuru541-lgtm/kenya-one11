export type AgriculturalSector =
  | 'Dairy & Milk Processing'
  | 'Coffee Value Addition'
  | 'Tea Processing & Specialty'
  | 'Floriculture & Horticulture'
  | 'Irrigation & Commercial Farming'
  | 'Grain Storage & Silos'
  | 'Cold-Chain & Logistics'
  | 'Fertilizer & Animal Feeds'
  | 'Farm Machinery & Assembly'
  | 'Renewable Energy & Biogas'
  | 'Aquaculture & Livestock'
  | 'Agritech & AI Platforms'
  | 'Export Aggregation Hubs'
  | 'Research & Innovation Parks';

export type InvestmentStructure =
  | 'Private Equity'
  | 'Joint Venture'
  | 'Public-Private Partnership (PPP)'
  | 'Cooperative Investment'
  | 'Contract Farming'
  | 'Equipment Leasing'
  | 'Project Financing'
  | 'Concessional Debt';

export type ProjectStage =
  | 'Concept / Pre-Feasibility'
  | 'Feasibility Study Completed'
  | 'Shovel-Ready / Permitted'
  | 'Under Construction / Brownfield'
  | 'Operational & Scaling';

export type VerificationStatus = 'Independently Verified' | 'County Endorsed' | 'Indicative Sponsor Estimate';

export interface ProjectDocument {
  title: string;
  type: 'PDF' | 'XLSX' | 'DOC';
  size: string;
  isConfidential: boolean;
}

export interface InvestmentProject {
  id: string;
  title: string;
  slug: string;
  sector: AgriculturalSector;
  county: string;
  region: 'Central' | 'Rift Valley' | 'Western' | 'Eastern' | 'Coast' | 'North Eastern' | 'Nyanza';
  sponsor: string;
  sponsorType: 'County Government' | 'Private Agribusiness' | 'Farmer Cooperative' | 'Public Entity (State Corp)' | 'Joint Venture';
  investmentRequiredUSD: number;
  projectStage: ProjectStage;
  verificationStatus: VerificationStatus;
  landRequirementHa: number;
  landOwnershipStatus: string;
  productionCapacity: string;
  infrastructureAvailable: string[];
  partnershipStructures: InvestmentStructure[];
  commercialModel: string;
  marketAccess: string;
  esgImpact: {
    jobsCreated: number;
    youthPercentage: number;
    smallholdersSupported: number;
    carbonOffsetTonsPerYear?: number;
    waterEfficiencyScore: string;
  };
  applicablePermits: string[];
  documents: ProjectDocument[];
  contactPerson: {
    name: string;
    role: string;
    organization: string;
    email: string;
  };
  featuredImage: string;
  summary: string;
  financialProjections: {
    indicativeIRR: string;
    paybackYears: string;
    ebitdaMarginYear3: string;
    note: string;
  };
}

export interface G2GCountry {
  id: string;
  country: string;
  flagEmoji: string;
  ministry: string;
  agency: string;
  cooperationFocus: string[];
  activeProgrammes: {
    name: string;
    budgetUSD: string;
    counterpart: string;
    status: 'Active' | 'Under Ratification' | 'In Scoping';
    signedYear: number;
    description: string;
  }[];
  bilateralAgreementsCount: number;
  openCooperationWindows: string[];
  leadDiplomatContact: string;
}

export interface PPPProject {
  id: string;
  projectName: string;
  category: 'County Aggregation & Industrial Park (CAIP)' | 'Irrigation Concession' | 'Cold-Chain Network' | 'Modern Abattoir' | 'Grain Silo Terminal';
  sponsoringAuthority: string;
  county: string;
  capitalExpenditureUSD: number;
  procurementStatus: 'Expression of Interest (EOI)' | 'Request for Proposal (RFP)' | 'Preferred Bidder Negotiations' | 'Concession Signed' | 'Feasibility Cleared';
  legalFramework: string;
  procurementPortalUrl: string;
  concessionTenorYears: number;
  targetClosingDate: string;
  summary: string;
  verifiedOfficialContact: string;
}

export interface CountyProfile {
  name: string;
  code: number;
  region: string;
  governor: string;
  capital: string;
  arableLandSqKm: number;
  primaryValueChains: string[];
  processingOpportunities: string[];
  infrastructureRating: 'High' | 'Moderate' | 'Developing';
  investmentIncentives: string[];
  activeProjectsCount: number;
  cecmAgricultureContact: string;
}

export interface TradeRequirement {
  id: string;
  buyerCompany: string;
  country: string;
  commodity: string;
  volumeRequired: string;
  deliveryTerms: string;
  requiredCertifications: string[];
  closingDate: string;
  status: 'Open for Offers' | 'Evaluating Bids' | 'Contract Awarded';
  contactOffice: string;
}

export interface InnovationOpportunity {
  id: string;
  title: string;
  leadInstitution: string;
  partnerInstitutions: string[];
  focusArea: string;
  trlLevel: number; // 1-9
  fundingSoughtUSD: number;
  seekingPartnershipType: 'Commercialization Partner' | 'Pilot Farm Testbed' | 'Co-Funder' | 'IP Licensing';
  abstract: string;
  verifiedPrincipalInvestigator: string;
}

export interface DiasporaOpportunity {
  id: string;
  title: string;
  assetClass: 'Turnkey Avocado Orchard' | 'Cooperative Dairy Share' | 'Specialty Coffee Roastery Syndicate' | 'Greenhouse Horticulture';
  location: string;
  minimumInvestmentUSD: number;
  tenorYears: number;
  titleDeedStatus: 'Verified Clean Freehold' | 'Leasehold 99-yr' | 'Cooperative Shareholder Registry';
  managementPartner: string;
  remoteMonitoringFeatures: string[];
  escrowBank: string;
}

export type ProposalStatus =
  | 'SUBMITTED'
  | 'UNDER REVIEW'
  | 'ADDITIONAL INFORMATION REQUIRED'
  | 'QUALIFIED'
  | 'INTRODUCTION REQUESTED'
  | 'DUE DILIGENCE'
  | 'NEGOTIATION'
  | 'AGREEMENT SIGNED'
  | 'ACTIVE PROJECT';

export interface PartnershipProposal {
  referenceNumber: string;
  organizationName: string;
  country: string;
  entityType: 'Foreign Government' | 'Development Finance Institution' | 'Sovereign Wealth Fund' | 'Private Agribusiness' | 'Impact Fund' | 'County Government' | 'Cooperative' | 'Youth-led Enterprise';
  contactPerson: string;
  email: string;
  partnershipType: string;
  sector: AgriculturalSector;
  projectDescription: string;
  estimatedFundingUSD: number;
  expectedOutcomes: string;
  submissionDate: string;
  status: ProposalStatus;
  statusHistory: {
    status: ProposalStatus;
    date: string;
    remarks: string;
  }[];
  assignedSpecialist?: string;
  nextMilestone?: string;
}
