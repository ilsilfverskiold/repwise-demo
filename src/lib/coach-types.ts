// Types shared by the coach data layer (server) and the Deal Coach screen (client).
import type { BuyingRole } from "./types";

/** The six working stages, in order. A deal's stageIndex is 1-based into this list. */
export const PIPELINE_STAGES = ["New", "Discovery", "Qualified", "Demo", "Proposal", "Negotiation"] as const;
export type PipelineStageName = (typeof PIPELINE_STAGES)[number];

/** One deal, reduced to what the coach measures. Computed from the raw data in src/lib/coach.ts. */
export interface CoachDeal {
  id: string; // lead-01
  slug: string;
  name: string;
  role: string;
  company: string;
  repId: string;
  valueK: number; // annual subscription in kEUR
  budgetMaxK: number | null;
  budgetCovers: boolean; // stated budget at or above the quote (or approved without a figure)
  auth: BuyingRole; // the main contact's buying role
  ebEngaged: boolean; // the economic buyer has taken part in a call or meeting
  status: "won" | "lost" | "open";
  stageIndex: number; // open: current stage; lost: stage it was lost at; won: last stage before the win
  contacts: number; // distinct prospect-side people engaged
  employees: number;
  activityCount: number;
  nextStep: { date: string; description: string } | null;
  closedAt: string | null;
  discountPct: number;
  source: string; // how the lead came in (referral, inbound_website, ...)
  createdAt: string;
  lastActivity: { date: string; type: string } | null;
}

export interface CoachRep {
  id: string; // tm-sofia
  name: string;
  initials: string;
}

export type MistakeType = "Personal data" | "Process";
export type IssueLevel = "bad" | "warn" | "good";

export interface CoachEvidence {
  leadId: string;
  activityId: string;
  quote: string; // must appear verbatim in that activity (checked by scripts/validate-data.mjs)
  label: string; // who said it, where, when
}

export interface CoachMistake {
  id: string;
  title: string;
  type: MistakeType;
  rubric: string;
  lost: string[]; // lead ids
  open: string[]; // lead ids
  detect: PipelineStageName; // first stage where it is detectable
  desc: string;
  evidence?: CoachEvidence;
  fixNow: string;
  fixNext: string;
  atStakeK?: number; // value at stake when no deal has been lost to it yet
}

export interface CoachPostmortem {
  cause: string; // mistake id
  warnStage: number; // 1-based stage where the warning first became visible
  reason: string;
  signal: string;
  lesson: string;
  evidence?: CoachEvidence;
}

/** Why a won deal was won: the move to repeat, and the recurring mistake it is the opposite of. */
export interface CoachWin {
  pattern: string; // what made it work, as a short title
  avoided: string; // mistake id
  moveStage: number; // 1-based working stage where the key move happened
  story: string;
  move: string; // the move to repeat on open deals
  evidence?: CoachEvidence;
}

export interface CoachAction {
  leadId: string;
  urgency: "Urgent" | "Watch" | "Check";
  due: string;
  mistakes: string[];
  pattern: string;
  issues: { text: string; level: IssueLevel }[];
  action: string;
}

export interface CoachRule {
  id: string;
  title: string;
  desc: string;
  stage: PipelineStageName;
  catches: string[]; // lost lead ids this rule would have flagged early
  note?: string; // shown instead of the catch count when the rule has caught no losses yet
}

/** How managers handled the coach's suggestions: product usage, so it comes from the report, not the deals. */
export interface CoachReviews {
  total: number;
  split: { label: string; n: number }[];
}

/** "Is the coaching working?": reviews from the report; behaviour and conversion computed from the activities. */
export interface CoachLoop extends CoachReviews {
  behaviors: { label: string; before: number; after: number; sample: string }[]; // before/after in %
  conversion: { label: string; before: string; after: string }[];
  sample: string;
}

/** The contents of data/coach/<week>.json: the coach's analysis, written from the raw data. */
export interface CoachReport {
  week: number;
  year: number;
  reportDate: string; // YYYY-MM-DD
  mistakes: CoachMistake[];
  postmortems: Record<string, CoachPostmortem>;
  wins: Record<string, CoachWin>;
  actNow: CoachAction[];
  reps: Record<string, { pattern: string; focus: string }>;
  rules: CoachRule[];
  reviews: CoachReviews;
}

export interface CoachData {
  deals: CoachDeal[];
  reps: CoachRep[];
  report: CoachReport;
  loop: CoachLoop;
}
