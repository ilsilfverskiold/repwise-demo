// Schema for the synthetic sales dataset in /data. Every person and company in it is fictional.

export type StageId =
  | "new"
  | "discovery"
  | "qualified"
  | "demo"
  | "proposal"
  | "negotiation"
  | "closed_won"
  | "closed_lost";

export type BuyingRole =
  | "economic_buyer"
  | "champion"
  | "technical_evaluator"
  | "user"
  | "influencer"
  | "procurement"
  | "legal"
  | "blocker";

export type LeadSource =
  | "referral"
  | "inbound_website"
  | "inbound_webinar"
  | "inbound_content"
  | "event"
  | "outbound_sdr"
  | "partner"
  | "linkedin";

// ---------- Seller (the company doing the selling) ----------

export interface Seller {
  company: SellerCompany;
  product: Product;
  pricing: Pricing;
  stages: StageDefinition[];
  team: TeamMember[];
  competitors: Competitor[];
  referenceCustomers: ReferenceCustomer[];
}

export interface SellerCompany {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  founded: number;
  hq: string;
  offices: string[];
  employees: number;
  funding: string;
  customers: number;
  countries: string[];
  certifications: string[];
  dataHosting: string;
  website: string;
}

export interface Product {
  name: string;
  summary: string;
  modules: { id: string; name: string; type: "core" | "add_on"; description: string; keyCapabilities: string[] }[];
  integrations: string[];
  differentiators: string[];
  typicalResults: string[];
  freeOffers: { name: string; description: string }[];
}

export interface Pricing {
  currency: "EUR";
  validFrom: string;
  tiers: {
    id: "starter" | "growth" | "enterprise";
    name: string;
    annualPrice: number | null;
    annualPriceFrom?: number;
    limits: string;
    includes: string[];
    implementationFee: string;
    typicalTimeToValue: string;
  }[];
  addOns: { id: string; name: string; annualPrice: number | string; availableOn: string[]; description: string }[];
  discountPolicy: string[];
  paymentTerms: string[];
  pilots: string;
}

export interface StageDefinition {
  id: StageId;
  name: string;
  order: number;
  description: string;
  exitCriteria: string[];
  defaultProbability: number;
}

export interface TeamMember {
  id: string; // "tm-sofia"
  name: string;
  pronouns: string;
  role: string;
  territory?: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  personality: string;
  voiceMemoStyle?: string;
}

export interface Competitor {
  id: string;
  name: string;
  type: string;
  positioning: string;
  typicalPrice: string;
  strengths: string[];
  weaknesses: string[];
}

export interface ReferenceCustomer {
  name: string;
  industry: string;
  country: string;
  customerSince: string;
  contact: string;
  results: string[];
  referenceable: boolean;
}

// ---------- Materials (the seller's collateral library) ----------

export type MaterialType =
  | "pitch_deck"
  | "demo_deck"
  | "one_pager"
  | "case_study"
  | "pricing_sheet"
  | "whitepaper"
  | "guide"
  | "template"
  | "ebook"
  | "webinar"
  | "product_sheet";

export interface Material {
  id: string; // "mat-pitch-deck"
  title: string;
  type: MaterialType;
  format: "pptx" | "pdf" | "xlsx" | "docx" | "video";
  fileName: string;
  version: string;
  lastUpdated: string; // YYYY-MM-DD
  ownerTeam: string;
  audience: string;
  description: string;
  whenToUse: string;
  slides?: Slide[];
  sections?: Section[];
}

export interface Slide {
  number: number;
  title: string;
  content: string[];
  visual?: string;
  speakerNotes?: string;
}

export interface Section {
  heading: string;
  body: string;
}

// ---------- Leads ----------

/** A fully loaded lead: lead.json plus its documents/ and activities/ folders. */
export interface Lead extends LeadRecord {
  documents: LeadDocument[];
  activities: Activity[];
}

/** The contents of data/leads/<slug>/lead.json */
export interface LeadRecord {
  id: string; // "lead-01"
  slug: string; // "01-fjallgard-livs"
  person: Person;
  company: Company;
  stakeholders: Stakeholder[];
  deal: Deal;
  stageHistory: StageChange[];
}

export interface Person {
  id: string; // "p-01"
  firstName: string;
  lastName: string;
  fullName: string;
  pronouns: string;
  title: string;
  department: string;
  seniority: "C-level" | "VP" | "Director" | "Head" | "Manager" | "Lead" | "Founder";
  email: string;
  phone: string;
  location: string;
  timezone: string;
  languages: string[];
  ageRange: string;
  buyingRole: BuyingRole;
  budgetAuthority: string;
  reportsTo: string;
  communicationStyle: string;
  preferredChannel: "email" | "phone" | "video" | "in_person";
  motivations: string[];
  concerns: string[];
  rapportNotes: string[];
  linkedin: LinkedInProfile;
  dataSources: string[];
}

export interface LinkedInProfile {
  url: string;
  headline: string;
  about: string;
  location: string;
  connections: number;
  followers: number;
  experience: { title: string; company: string; location?: string; start: string; end: string | null; description: string }[];
  education: { school: string; degree: string; field: string; startYear: number; endYear: number }[];
  skills: string[];
  certifications: string[];
  languages: string[];
  recentActivity: {
    date: string;
    type: "post" | "comment" | "repost" | "article";
    text: string;
    reactions: number;
    comments: number;
  }[];
}

export interface Company {
  id: string; // "c-01"
  name: string;
  legalName: string;
  domain: string;
  website: string;
  industry: string;
  subIndustry: string;
  description: string;
  founded: number;
  hq: { address: string; city: string; country: string };
  locations: string[];
  employees: number;
  employeeGrowthYoY: number; // percent
  revenue: { amount: number; currency: string; year: number };
  ownership: string;
  fiscalYearEnd: string;
  customers: string;
  salesChannels: string[];
  skuCount: number;
  warehouses: number;
  stores?: number;
  techStack: { erp: string; wms?: string; ecommerce?: string; bi?: string; planning: string; other?: string[] };
  inventory: { value: { amount: number; currency: string }; turnsPerYear?: number; serviceLevel?: string; wasteOrObsolescence?: string };
  painPoints: string[];
  strategicInitiatives: string[];
  recentNews: { date: string; headline: string; summary: string; source: string }[];
  linkedin: { url: string; followers: number; employeesOnLinkedIn: number; tagline: string };
  dataSources: string[];
}

export interface Stakeholder {
  id: string; // "s-01-1"
  fullName: string;
  pronouns: string;
  title: string;
  email: string;
  buyingRole: BuyingRole;
  attitude: "champion" | "supportive" | "neutral" | "skeptical" | "blocker" | "unknown";
  influence: "high" | "medium" | "low";
  notes: string;
}

export interface Deal {
  id: string; // "deal-01"
  name: string;
  ownerId: string; // team member id
  supportingTeam: string[];
  stage: StageId;
  probability: number; // 0-100, as entered by the rep
  forecastCategory: "pipeline" | "best_case" | "commit" | "closed" | "omitted";
  createdAt: string; // YYYY-MM-DD
  expectedCloseDate: string;
  closedAt?: string;
  source: LeadSource;
  sourceDetail: string;
  referredBy?: string;
  tier: "starter" | "growth" | "enterprise";
  modules: string[];
  amount: {
    currency: "EUR";
    annual: number;
    implementation: number;
    termYears: number;
    discountPercent: number;
    tcv: number; // annual * termYears * (1 - discount) + implementation
  };
  budget: {
    status: "approved" | "earmarked" | "in_process" | "unknown" | "insufficient";
    statedAmount: string; // as the prospect said it, in their currency
    maxAnnualEur: number | null; // the stated ceiling converted to EUR per year; null when no figure was given
    statedBy: string;
    fiscalTiming: string;
    notes: string;
  };
  meddic: {
    metrics: string[];
    economicBuyer: string;
    decisionCriteria: string[];
    decisionProcess: string;
    paperProcess: string;
    identifiedPain: string[];
    champion: string;
    competition: string[];
  };
  competitors: { name: string; status: "active" | "eliminated" | "status_quo" | "chosen"; notes: string }[];
  risks: string[];
  nextStep: { date: string; description: string; ownerId: string } | null;
  outcome?: { result: "won" | "lost"; date: string; reason: string; details: string; lessons: string[] };
}

export interface StageChange {
  stage: StageId;
  enteredAt: string; // YYYY-MM-DD
  exitedAt: string | null;
  triggerActivityId: string | null;
  changedBy: string; // team member id
  note: string;
}

// ---------- Lead documents (proposals, ROI analyses, ...) ----------

export interface LeadDocument {
  id: string; // "doc-01-proposal-v1"
  leadId: string;
  type:
    | "proposal"
    | "roi_analysis"
    | "mutual_action_plan"
    | "pov_results"
    | "order_form"
    | "tco_analysis"
    | "pilot_proposal"
    | "meeting_recap";
  title: string;
  version: string;
  date: string;
  authorId: string;
  status: "draft" | "sent" | "accepted" | "signed" | "superseded";
  summary: string;
  sections: Section[];
}

// ---------- Activities ----------

export type ActivityType = "email" | "call" | "online_meeting" | "in_person_meeting";

interface ActivityBase {
  id: string; // "a-01-003", numbered in date order within a lead
  leadId: string;
  type: ActivityType;
  date: string; // ISO 8601 with offset, e.g. 2026-08-26T10:00:00+02:00
  title: string;
  ownerId: string; // seller team member responsible
  summary: string; // neutral 1-3 sentence summary
  stageAtTime: StageId;
  relatedMaterialIds: string[];
  relatedDocumentIds: string[];
}

export interface EmailAddress {
  name: string;
  email: string;
}

export interface EmailActivity extends ActivityBase {
  type: "email";
  threadId: string;
  direction: "inbound" | "outbound" | "internal";
  from: EmailAddress;
  to: EmailAddress[];
  cc: EmailAddress[];
  subject: string;
  body: string;
  attachments: { fileName: string; materialId?: string; documentId?: string }[];
}

export interface Participant {
  name: string;
  title: string;
  side: "seller" | "prospect" | "third_party";
  personId?: string; // p-01, s-01-2 or tm-sofia
  joinedLateMinutes?: number;
  leftEarly?: boolean;
}

export interface TranscriptTurn {
  speaker: string;
  timestamp: string; // HH:MM:SS from the start of the recording
  text: string;
}

export interface ActionItem {
  owner: string;
  description: string;
  due?: string;
}

export interface CallActivity extends ActivityBase {
  type: "call";
  direction: "inbound" | "outbound";
  durationMinutes: number;
  participants: Participant[];
  outcome: string;
  transcript: TranscriptTurn[];
  repNotes?: string;
}

export interface OnlineMeetingActivity extends ActivityBase {
  type: "online_meeting";
  platform: "Microsoft Teams" | "Zoom" | "Google Meet";
  scheduledMinutes: number;
  durationMinutes: number;
  participants: Participant[];
  agenda: string[];
  recording: { recorded: boolean; transcribedBy: string };
  transcript: TranscriptTurn[];
  actionItems: ActionItem[];
  repNotes?: string;
}

export interface VoiceMemo {
  recordedAt: string; // ISO 8601
  recordedBy: string; // team member id
  durationSeconds: number;
  transcript: string; // raw speech-to-text of the rep's personal notes: subjective, unpolished
}

export interface InPersonMeetingActivity extends ActivityBase {
  type: "in_person_meeting";
  location: { name: string; address: string; city: string; country: string };
  durationMinutes: number;
  participants: Participant[];
  agenda: string[];
  recording: { recorded: boolean; transcribedBy: string; note?: string };
  transcript: TranscriptTurn[]; // empty when the meeting was not recorded
  voiceMemo: VoiceMemo;
  actionItems: ActionItem[];
}

export type Activity = EmailActivity | CallActivity | OnlineMeetingActivity | InPersonMeetingActivity;
