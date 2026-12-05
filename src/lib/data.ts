// Server-side loaders for the synthetic dataset in /data. Use from server components and route handlers only.
import fs from "node:fs";
import path from "node:path";
import type { Activity, Lead, LeadDocument, LeadRecord, Material, Seller, StageId } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(file, "utf8")) as T;
}

function readJsonDir<T>(dir: string): T[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => readJson<T>(path.join(dir, f)));
}

export function getSeller(): Seller {
  return readJson<Seller>(path.join(DATA_DIR, "seller.json"));
}

export function getMaterials(): Material[] {
  return readJsonDir<Material>(path.join(DATA_DIR, "materials"));
}

export function getMaterial(id: string): Material | undefined {
  return getMaterials().find((m) => m.id === id);
}

function loadLead(slug: string): Lead {
  const dir = path.join(DATA_DIR, "leads", slug);
  const record = readJson<LeadRecord>(path.join(dir, "lead.json"));
  const documents = readJsonDir<LeadDocument>(path.join(dir, "documents"));
  const activities = readJsonDir<Activity>(path.join(dir, "activities")).sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );
  return { ...record, documents, activities };
}

export function getLeadSlugs(): string[] {
  const dir = path.join(DATA_DIR, "leads");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((d) => fs.existsSync(path.join(dir, d, "lead.json")))
    .sort();
}

export function getLeads(): Lead[] {
  return getLeadSlugs().map(loadLead);
}

/** Look up a lead by id ("lead-01") or slug ("01-fjallgard-livs"). */
export function getLead(idOrSlug: string): Lead | undefined {
  const slug = getLeadSlugs().find((s) => s === idOrSlug || `lead-${s.slice(0, 2)}` === idOrSlug);
  return slug ? loadLead(slug) : undefined;
}

/** Leads grouped by their deal's current stage, in pipeline order. */
export function getPipeline(): { stage: Seller["stages"][number]; leads: Lead[] }[] {
  const leads = getLeads();
  return getSeller()
    .stages.slice()
    .sort((a, b) => a.order - b.order)
    .map((stage) => ({ stage, leads: leads.filter((l) => l.deal.stage === (stage.id as StageId)) }));
}
