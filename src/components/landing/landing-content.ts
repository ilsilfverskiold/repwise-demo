// Marketing copy for the Repwise landing page, as written in the design (Repwise Landing.dc.html).
import type { RowTone } from "@/lib/landing";

export const TONE: Record<RowTone, string> = {
  good: "var(--good)",
  warn: "var(--warn)",
  bad: "var(--bad)",
  accent: "var(--color-accent-500)",
  muted: "var(--color-neutral-400)",
};

export const NAV_LINKS = [
  ["#how", "How it works"],
  ["#product", "Product"],
  ["#sources", "Data sources"],
  ["#pricing", "Pricing"],
  ["#faq", "FAQ"],
] as const;

/** Hero steps: label, icon, panel title. */
export const HERO = [
  ["Read the deals", "ph-bold ph-database", "Reading the pipeline · read-only"],
  ["Check next steps", "ph-bold ph-signpost", "Next step on every open deal"],
  ["Spot the gaps", "ph-bold ph-magnifying-glass", "Follow-up gaps this week"],
  ["Show the evidence", "ph-bold ph-file-search", "Evidence: record, field, rule"],
  ["Suggest an action", "ph-bold ph-lightbulb", "For the owner to review"],
] as const;

export const STEPS = [
  {
    icon: "ph ph-plugs-connected",
    when: "Day 1",
    title: "Connect CRM, email and meetings",
    copy: "Read-only access to deals, customer email threads and call and meeting transcripts. Open deals are checked the same day.",
  },
  {
    icon: "ph ph-sliders-horizontal",
    when: "Week 1",
    title: "Agree the rules",
    copy: "With your sales manager: how many days without a next step is a gap, what counts as stalled per stage, when a customer is quiet.",
  },
  {
    icon: "ph ph-arrows-clockwise",
    when: "Every week",
    title: "Recover and track",
    copy: "Managers review the queue and the weekly coach report, reps work their own items, and every flag ends as recovered, disqualified or still open.",
  },
];

export const INTEGRATIONS = ["HubSpot", "Pipedrive", "Salesforce", "Dynamics 365", "Gmail", "Outlook", "Teams", "Zoom", "Google Meet", "Slack"];

export const DATA_COLS = [
  {
    title: "Repwise reads",
    icon: "ph-bold ph-database",
    mark: "ph-bold ph-check",
    dark: false,
    items: [
      "Deals: stage, amount, close date, next step, owner, source",
      "Customer email threads: what was asked, promised and answered",
      "Call and meeting transcripts: budget, decision process, objections",
      "The voice notes reps record after in-person meetings",
      "Accounts and contacts: role, buying committee, owner",
    ],
    tools: ["HubSpot", "Salesforce", "Gmail", "Outlook", "Teams", "Zoom"],
  },
  {
    title: "Repwise never tracks",
    icon: "ph-bold ph-eye-slash",
    mark: "ph-bold ph-x",
    dark: true,
    items: [
      "Login time, clicks, keystrokes or location",
      "Time at a desk",
      "Message or call volume as a measure of effort",
      "Rankings or productivity scores for reps",
      "Internal chat or email between colleagues",
    ],
    tools: ["Account-level analysis only"],
  },
  {
    title: "You stay in control",
    icon: "ph-bold ph-shield-check",
    mark: "ph-bold ph-check",
    dark: false,
    items: [
      "Every finding cites the record or the quote it rests on",
      "No CRM change without approval",
      "Access restricted by role",
      "Retention agreed with you; export and delete any time",
      "Employee notice and review in every rollout",
    ],
    tools: ["EU data residency", "GDPR", "DPA"],
  },
];

export type Phase = "core" | "addon";
export const PHASES: { id: Phase; label: string; note: string }[] = [
  { id: "core", label: "Core", note: "included from day 1" },
  { id: "addon", label: "Add-on", note: "switch on per source" },
];

export const SOURCE_CARDS: { icon: string; what: string; where: string; phase: Phase; uses: string; tools: string[] }[] = [
  { icon: "ph ph-kanban", what: "Deals, contacts and tasks", where: "CRM", phase: "core", uses: "Stage, next step, tasks, owner, source and last activity date. The basis for every flag.", tools: ["HubSpot", "Pipedrive", "Salesforce", "Dynamics 365"] },
  { icon: "ph ph-calendar-blank", what: "Meeting details", where: "Calendar", phase: "addon", uses: "Time and attendees only, to see if a next meeting is booked when the CRM has no next step.", tools: ["Google Calendar", "Outlook Calendar"] },
  { icon: "ph ph-envelope-simple", what: "Customer emails", where: "The rep’s mailbox", phase: "core", uses: "The customer threads: what was asked, promised and answered, and when. Each user connects their own mailbox.", tools: ["Gmail", "Outlook"] },
  { icon: "ph ph-video-camera", what: "Meeting transcripts", where: "Meeting platform", phase: "core", uses: "What the customer said about budget, decision process and objections, quoted back as evidence for each finding.", tools: ["Teams", "Google Meet", "Zoom"] },
  { icon: "ph ph-phone", what: "Phone calls", where: "Phone system", phase: "core", uses: "Call transcripts, so commitments made on the phone are not lost when nobody logs them.", tools: ["Aircall", "RingCentral", "Dialpad", "Teams Phone"] },
  { icon: "ph ph-microphone", what: "In-person voice notes", where: "Repwise app", phase: "core", uses: "The rep’s own notes after a meeting, transcribed: who was there, how it went, what comes next.", tools: ["Swedish and English speech-to-text"] },
  { icon: "ph ph-buildings", what: "Company data", where: "Registries and news", phase: "addon", uses: "Status changes, new owners or bankruptcies that explain why an account went quiet.", tools: ["Bolagsverket", "Brønnøysund", "CVR", "PRH", "Companies House"] },
  { icon: "ph ph-identification-card", what: "Contact changes", where: "Licensed enrichment", phase: "addon", uses: "When a contact changes job, so the account can be routed to a new person. No scraping.", tools: ["Apollo", "Cognism", "Breeze Intelligence"] },
  { icon: "ph ph-signature", what: "Proposals and contracts", where: "Docs and e-signature", phase: "addon", uses: "Sent, opened and signed dates, to flag proposals with no response.", tools: ["Scrive", "Oneflow", "DocuSign", "PandaDoc"] },
  { icon: "ph ph-folder-simple", what: "Sales materials", where: "File storage", phase: "addon", uses: "Which materials were shared on a deal, as context for the suggested action.", tools: ["Google Drive", "SharePoint", "Notion"] },
];

export const BAND_STATS = [
  { v: "0", k: "rep rankings or productivity scores" },
  { v: "Read-only", k: "access to the CRM, customer email and transcripts" },
  { v: "1", k: "click from every finding to the record or quote behind it" },
  { v: "100%", k: "of CRM changes approved by a person first" },
];

export interface Plan {
  id: string;
  name: string;
  for: string;
  fixed?: number;
  annual?: number;
  monthly?: number;
  from?: number;
  note?: string;
  badge?: string;
  cta: string;
  lead: string;
  items: string[];
}

export const PLANS: Plan[] = [
  { id: "pilot", name: "Pilot", for: "Prove it on one team before you commit", fixed: 1900, note: "60 days · up to 10 reps", cta: "Start a pilot", lead: "Everything in Growth, for one team:", items: ["Read-only CRM connection and rule setup", "Recovery queue and rep work queues", "Day-60 report: recovered, disqualified, unresolved", "Fee credited to year one"] },
  { id: "team", name: "Team", for: "One sales team closing follow-up gaps", annual: 49, monthly: 59, cta: "Choose Team", lead: "Per rep, minimum 5 reps:", items: ["Recovery queue for managers", "Work queue for every rep", "Evidence on every flag: record, field, rule", "Standard follow-up rules", "HubSpot, Pipedrive, Salesforce, Dynamics 365"] },
  { id: "growth", name: "Growth", for: "Teams that want to see what gets recovered", annual: 89, monthly: 105, badge: "Most teams", cta: "Choose Growth", lead: "Everything in Team, plus:", items: ["Your own follow-up rules per stage", "Outcome tracking and trends", "Proposed CRM tasks with approval", "Unlimited teams and managers", "Weekly digest in Slack or Teams"] },
  { id: "ent", name: "Enterprise", for: "Several sales orgs, stricter security", from: 40000, cta: "Talk to us", lead: "Everything in Growth, plus:", items: ["SSO and SCIM", "EU data residency, custom retention", "API and data export", "Rules per region or segment", "Dedicated success manager"] },
];

export const FAQ = [
  ["Does Repwise monitor my reps?", "No. It reads customer conversations to understand deals: what the customer said, what was promised and what should happen next. It does not track logins, clicks, location or message volume, it does not read internal chat, and it does not rank reps."],
  ["What does “no next step” mean?", "That the CRM has no record of a next step or open task. It does not prove that nobody followed up; the CRM may be incomplete. Reps can mark an item as already handled, and those cases show up as data gaps to fix at the source."],
  ["What data do you read?", "Read-only access to the CRM (deals, stages, next steps, tasks, owners), the customer email threads in each connected mailbox, call and meeting transcripts, and the voice notes reps record after in-person meetings. Internal chat and email between colleagues are not read."],
  ["Who sees what?", "Managers see the recovery queue and team-level patterns by stage, source, segment and age. An owner is shown only to route a specific account. Reps see their own work queue. There are no leaderboards."],
  ["Can Repwise change our CRM?", "Only with approval. Reps can propose a CRM task, and it is created only after it is approved."],
  ["How do you handle employee privacy?", "The purpose is limited to customer follow-up and written into the contract. Calls and meetings are recorded only with notice to everyone on them, data is stored in the EU, retention is agreed with you, and you can export or delete everything. Each employer still assesses its own legal basis, employee notice and any works-council obligations before rollout."],
] as const;

export const eur = (n: number) => `€${Math.round(n).toLocaleString("en").replace(/,/g, " ")}`;
