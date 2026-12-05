// Types for one deal's review page, shared by the server loader and the client page.
import type { IssueLevel } from "./coach-types";
import type { Lead } from "./types";

export type Severity = "problem" | "watch" | "good";
export type EvidenceKind = "email" | "call" | "online_meeting" | "in_person_meeting" | "voiceMemo" | "repNotes";

export interface ResolvedEvidence {
  activityId: string;
  match: string; // highlighted in the activity drawer
  quote: string;
  src: string;
  kind: EvidenceKind;
}

export interface DealFinding {
  id: string;
  sev: Severity;
  rubric: string;
  type: string;
  stage: string;
  title: string;
  text: string;
  evidence: ResolvedEvidence[];
  nowLabel: string;
  now: string;
  next: string;
}

export interface RubricRow {
  label: string;
  status: "good" | "warn" | "bad";
  note: string;
  findingId: string | null;
}

export interface DealOutcome {
  result: "won" | "lost";
  date: string;
  warnStage: number | null; // 1-based working stage where the warning first showed (lost only)
  blocks: { label: string; text: string; tone: "neutral" | "warn" | "accent" | "good" }[];
  evidence: ResolvedEvidence | null;
}

export interface DealReviewData {
  lead: Omit<Lead, "documents">;
  documentCount: number;
  names: Record<string, string>; // team member id -> name
  reportDate: string;
  reportWeek: number;
  verdict: string;
  signals: { text: string; level: IssueLevel }[];
  findings: DealFinding[];
  rubric: RubricRow[];
  mainContact: { attitude: string; influence: string; read: string };
  reads: Record<string, string>; // stakeholder id -> coach read
  linkedinRead: string | null;
  outcome: DealOutcome | null;
  stageMedians: Record<string, number>; // team median days per working stage
}

/** A curated review (data/coach/deals/<lead id>.json) replaces the one derived from the weekly report. */
export interface CuratedReview {
  verdict: string;
  mainContact: { attitude: string; influence: string; read: string };
  reads: Record<string, string>;
  linkedinRead: string;
  findings: (Omit<DealFinding, "evidence"> & { ev: [activityId: string, field: "transcript" | "voiceMemo" | "repNotes" | "body", match: string][] })[];
}
