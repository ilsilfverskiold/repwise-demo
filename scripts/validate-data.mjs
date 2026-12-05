#!/usr/bin/env node
// Checks the synthetic dataset in /data: structure, ids, cross-references, dates and stages.
// Usage: node scripts/validate-data.mjs [lead-slug ...] [--materials] [--bundle] [--quiet]
//   --bundle writes data/dataset.json (seller + materials + fully loaded leads) for LLM use.
import fs from "node:fs";
import path from "node:path";

const DATA = path.resolve(import.meta.dirname, "..", "data");
const TODAY_END = new Date("2026-12-05T00:00:00+01:00");
const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith("--")));
const onlySlugs = args.filter((a) => !a.startsWith("--"));

const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    err(path.relative(DATA, file), `invalid JSON (${e.message})`);
    return null;
  }
}
const words = (s) => (typeof s === "string" ? s.split(/\s+/).filter(Boolean).length : 0);
const isStr = (v) => typeof v === "string" && v.trim().length > 0;
function need(obj, keys, where) {
  for (const k of keys) {
    const v = obj?.[k];
    if (v === undefined || v === null || (typeof v === "string" && !v.trim())) err(where, `missing ${k}`);
  }
}

// ---------- seller ----------
const seller = readJson(path.join(DATA, "seller.json"));
const teamIds = new Set(seller?.team?.map((t) => t.id) ?? []);
const STAGES = seller?.stages?.map((s) => s.id) ?? [];
const STAGE_ORDER = Object.fromEntries((seller?.stages ?? []).map((s) => [s.id, s.order]));

// ---------- materials ----------
const matDir = path.join(DATA, "materials");
const materials = [];
if (fs.existsSync(matDir)) {
  for (const f of fs.readdirSync(matDir).filter((f) => f.endsWith(".json")).sort()) {
    const m = readJson(path.join(matDir, f));
    if (!m) continue;
    const where = `materials/${f}`;
    need(m, ["id", "title", "type", "format", "fileName", "version", "lastUpdated", "audience", "description", "whenToUse"], where);
    if (m.id && `${m.id}.json` !== f) err(where, `id ${m.id} does not match file name`);
    if (!(m.slides?.length || m.sections?.length)) err(where, "needs slides or sections");
    materials.push(m);
  }
}
const materialIds = new Set(materials.map((m) => m.id));
const materialsReady = materials.length > 0;

// ---------- leads ----------
const leadsDir = path.join(DATA, "leads");
const leadSlugs = fs.existsSync(leadsDir)
  ? fs.readdirSync(leadsDir).filter((d) => fs.statSync(path.join(leadsDir, d)).isDirectory()).sort()
  : [];
const leads = [];
const report = [];

function stagesOnDate(history, day) {
  return history.filter((h) => h.enteredAt <= day && (h.exitedAt === null || h.exitedAt >= day)).map((h) => h.stage);
}

for (const slug of leadSlugs) {
  if (onlySlugs.length && !onlySlugs.includes(slug)) continue;
  const dir = path.join(leadsDir, slug);
  const lead = readJson(path.join(dir, "lead.json"));
  if (!lead) continue;
  const W = `leads/${slug}`;
  const nn = slug.slice(0, 2);
  need(lead, ["id", "slug", "person", "company", "stakeholders", "deal", "stageHistory"], W);
  if (lead.id !== `lead-${nn}`) err(W, `id should be lead-${nn}`);
  if (lead.slug !== slug) err(W, `slug should be ${slug}`);

  const p = lead.person ?? {};
  need(p, ["id", "fullName", "pronouns", "title", "email", "phone", "location", "timezone", "buyingRole", "budgetAuthority", "communicationStyle", "linkedin"], `${W} person`);
  if (p.id !== `p-${nn}`) err(W, `person.id should be p-${nn}`);
  if (p.email && !p.email.endsWith(".example")) err(W, `person email must use a .example domain`);
  const li = p.linkedin ?? {};
  need(li, ["url", "headline", "about"], `${W} linkedin`);
  if ((li.experience?.length ?? 0) < 2) err(W, "linkedin.experience needs at least 2 positions");
  if ((li.recentActivity?.length ?? 0) < 2) warn(W, "linkedin.recentActivity is thin");

  const c = lead.company ?? {};
  need(c, ["id", "name", "domain", "industry", "description", "employees", "revenue", "techStack", "painPoints"], `${W} company`);
  if (c.domain && !c.domain.endsWith(".example")) err(W, `company domain must end with .example`);

  const stakeholderIds = new Set((lead.stakeholders ?? []).map((s) => s.id));
  for (const s of lead.stakeholders ?? []) {
    if (!s.id?.startsWith(`s-${nn}-`)) err(W, `stakeholder id ${s.id} should start with s-${nn}-`);
    if (s.email && !s.email.endsWith(".example")) err(W, `stakeholder ${s.fullName} email must use .example`);
  }

  const d = lead.deal ?? {};
  need(d, ["id", "name", "ownerId", "stage", "probability", "createdAt", "expectedCloseDate", "source", "tier", "amount", "budget", "meddic", "risks"], `${W} deal`);
  if (!teamIds.has(d.ownerId)) err(W, `deal.ownerId ${d.ownerId} is not a team member`);
  for (const t of d.supportingTeam ?? []) if (!teamIds.has(t)) err(W, `supportingTeam ${t} is not a team member`);
  if (!STAGES.includes(d.stage)) err(W, `deal.stage ${d.stage} is not a stage`);
  if (d.amount) {
    const { annual, implementation, termYears, discountPercent, tcv } = d.amount;
    const expect = Math.round(annual * termYears * (1 - discountPercent / 100) + implementation);
    if (Math.abs(expect - tcv) > 1) err(W, `deal.amount.tcv ${tcv} should be ${expect}`);
  }
  if (["closed_won", "closed_lost"].includes(d.stage) && !d.outcome) err(W, "closed deal needs outcome");
  if (d.budget && !(d.budget.maxAnnualEur === null || typeof d.budget.maxAnnualEur === "number")) err(W, "deal.budget.maxAnnualEur must be a number or null");

  // documents
  const documents = [];
  const docDir = path.join(dir, "documents");
  if (fs.existsSync(docDir)) {
    for (const f of fs.readdirSync(docDir).filter((f) => f.endsWith(".json")).sort()) {
      const doc = readJson(path.join(docDir, f));
      if (!doc) continue;
      const where = `${W}/documents/${f}`;
      need(doc, ["id", "leadId", "type", "title", "date", "authorId", "status", "summary", "sections"], where);
      if (doc.id && `${doc.id}.json` !== f) err(where, `id ${doc.id} does not match file name`);
      if (doc.leadId !== lead.id) err(where, `leadId should be ${lead.id}`);
      if (!teamIds.has(doc.authorId)) err(where, `authorId ${doc.authorId} is not a team member`);
      if (!doc.sections?.length) err(where, "no sections");
      documents.push(doc);
    }
  }
  const docIds = new Set(documents.map((x) => x.id));

  // activities
  const activities = [];
  const actDir = path.join(dir, "activities");
  const files = fs.existsSync(actDir) ? fs.readdirSync(actDir).filter((f) => f.endsWith(".json")).sort() : [];
  if (!files.length) err(W, "no activities");
  for (const f of files) {
    const a = readJson(path.join(actDir, f));
    if (!a) continue;
    const where = `${W}/activities/${f}`;
    need(a, ["id", "leadId", "type", "date", "title", "ownerId", "summary", "stageAtTime"], where);
    const num = f.slice(0, 3);
    if (a.id !== `a-${nn}-${num}`) err(where, `id should be a-${nn}-${num}`);
    if (a.leadId !== lead.id) err(where, `leadId should be ${lead.id}`);
    if (!teamIds.has(a.ownerId)) err(where, `ownerId ${a.ownerId} is not a team member`);
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?[+-]\d{2}:\d{2}$/.test(a.date ?? "")) err(where, `date must be ISO 8601 with offset`);
    else {
      if (new Date(a.date) >= TODAY_END) err(where, `date ${a.date} is in the future (today is 2026-12-05)`);
      if (f.slice(4, 14) !== a.date.slice(0, 10)) err(where, `file name date does not match ${a.date.slice(0, 10)}`);
      const wd = new Date(a.date.slice(0, 10) + "T12:00:00Z").getUTCDay();
      if (wd === 0 || wd === 6) warn(where, "falls on a weekend");
    }
    if (!STAGES.includes(a.stageAtTime)) err(where, `stageAtTime ${a.stageAtTime} is not a stage`);
    for (const m of a.relatedMaterialIds ?? []) if (materialsReady && !materialIds.has(m)) err(where, `unknown material ${m}`);
    for (const x of a.relatedDocumentIds ?? []) if (!docIds.has(x)) err(where, `unknown document ${x}`);

    if (a.type === "email") {
      need(a, ["threadId", "direction", "from", "to", "subject", "body"], where);
      for (const at of a.attachments ?? []) {
        if (at.materialId && materialsReady && !materialIds.has(at.materialId)) err(where, `attachment: unknown material ${at.materialId}`);
        if (at.documentId && !docIds.has(at.documentId)) err(where, `attachment: unknown document ${at.documentId}`);
      }
      for (const addr of [a.from, ...(a.to ?? []), ...(a.cc ?? [])])
        if (addr?.email && !addr.email.endsWith(".example")) err(where, `address ${addr.email} must use .example`);
    } else if (["call", "online_meeting", "in_person_meeting"].includes(a.type)) {
      need(a, ["durationMinutes", "participants"], where);
      if (!a.participants?.length) err(where, "no participants");
      for (const pt of a.participants ?? []) {
        const id = pt.personId;
        if (id && !(id === p.id || stakeholderIds.has(id) || teamIds.has(id) || /^ext-/.test(id))) err(where, `participant personId ${id} not found`);
      }
      const recorded = a.type === "call" ? true : a.recording?.recorded;
      const turns = a.transcript ?? [];
      if (recorded && turns.length < 10) err(where, `recorded but transcript has only ${turns.length} turns`);
      if (!recorded && turns.length) err(where, "not recorded but has a transcript");
      const names = new Set((a.participants ?? []).map((x) => x.name));
      let last = -1;
      const toSec = (t) => t.split(":").reduce((s, x) => s * 60 + Number(x), 0);
      for (const [i, t] of turns.entries()) {
        if (!isStr(t.speaker) || !isStr(t.text) || !/^\d{2}:\d{2}:\d{2}$/.test(t.timestamp ?? "")) {
          err(where, `transcript turn ${i} malformed`);
          continue;
        }
        const s = toSec(t.timestamp);
        if (s < last) err(where, `transcript timestamp goes backwards at turn ${i}`);
        last = s;
        if (!names.has(t.speaker)) warn(where, `speaker "${t.speaker}" is not in participants`);
      }
      if (recorded && last > (a.durationMinutes + 2) * 60) err(where, `transcript runs past durationMinutes`);
      if (a.type === "in_person_meeting") {
        const vm = a.voiceMemo;
        if (!vm) err(where, "in-person meeting needs voiceMemo");
        else {
          if (!teamIds.has(vm.recordedBy)) err(where, `voiceMemo.recordedBy ${vm.recordedBy} is not a team member`);
          if (words(vm.transcript) < 150) err(where, `voiceMemo too short (${words(vm.transcript)} words)`);
          if (vm.recordedAt && a.date && new Date(vm.recordedAt) < new Date(a.date)) err(where, "voiceMemo recorded before the meeting");
        }
        need(a, ["location"], where);
      }
    } else err(where, `unknown type ${a.type}`);
    activities.push(a);
  }

  // chronology
  for (let i = 1; i < activities.length; i++)
    if (new Date(activities[i].date) < new Date(activities[i - 1].date)) err(W, `${activities[i].id} is earlier than ${activities[i - 1].id}`);

  // stage history
  const h = lead.stageHistory ?? [];
  if (!h.length) err(W, "empty stageHistory");
  for (let i = 0; i < h.length; i++) {
    const e = h[i];
    if (!STAGES.includes(e.stage)) err(W, `stageHistory: unknown stage ${e.stage}`);
    if (!teamIds.has(e.changedBy)) err(W, `stageHistory: changedBy ${e.changedBy} is not a team member`);
    if (i < h.length - 1 && e.exitedAt !== h[i + 1].enteredAt) err(W, `stageHistory: ${e.stage} exitedAt should equal next enteredAt`);
    if (e.triggerActivityId && !activities.some((a) => a.id === e.triggerActivityId)) err(W, `stageHistory: unknown trigger ${e.triggerActivityId}`);
    if (i > 0 && !["closed_lost"].includes(e.stage) && STAGE_ORDER[e.stage] < STAGE_ORDER[h[i - 1].stage]) warn(W, `stageHistory goes backwards to ${e.stage}`);
  }
  const lastH = h.at(-1);
  if (lastH && (lastH.stage !== d.stage || lastH.exitedAt !== null)) err(W, `last stageHistory entry must be ${d.stage} with exitedAt null`);
  for (const a of activities) {
    const ok = stagesOnDate(h, a.date?.slice(0, 10) ?? "");
    if (ok.length && !ok.includes(a.stageAtTime)) err(W, `${a.id} stageAtTime ${a.stageAtTime}; stageHistory says ${ok.join(" or ")}`);
  }

  // summary
  const byType = {};
  let tw = 0, vw = 0, ew = 0;
  for (const a of activities) {
    byType[a.type] = (byType[a.type] ?? 0) + 1;
    tw += (a.transcript ?? []).reduce((s, t) => s + words(t.text), 0);
    vw += words(a.voiceMemo?.transcript);
    ew += words(a.body);
  }
  report.push({ slug, stage: d.stage, ...byType, docs: documents.length, transcriptWords: tw, memoWords: vw, emailWords: ew });
  leads.push({ ...lead, documents, activities });
}

// ---------- coach reports (data/coach/*.json): every reference resolves, every quote is verbatim ----------
const coachDir = path.join(DATA, "coach");
if (!onlySlugs.length && fs.existsSync(coachDir)) {
  const byId = new Map(leads.map((l) => [l.id, l]));
  const sourceText = (a) =>
    [a.body, a.repNotes, a.voiceMemo?.transcript, ...(a.transcript ?? []).map((t) => t.text)].filter(isStr).join("\n");
  for (const f of fs.readdirSync(coachDir).filter((f) => f.endsWith(".json"))) {
    const W = `coach/${f}`;
    const r = readJson(path.join(coachDir, f));
    if (!r) continue;
    const mistakeIds = new Set((r.mistakes ?? []).map((m) => m.id));
    const lead = (id, what, stage) => {
      const l = byId.get(id);
      if (!l) err(W, `${what}: unknown lead ${id}`);
      else if (stage === "lost" && l.deal.stage !== "closed_lost") err(W, `${what}: ${id} is ${l.deal.stage}, not lost`);
      else if (stage === "open" && l.deal.stage.startsWith("closed")) err(W, `${what}: ${id} is ${l.deal.stage}, not open`);
      else if (stage === "won" && l.deal.stage !== "closed_won") err(W, `${what}: ${id} is ${l.deal.stage}, not won`);
    };
    const evidence = (ev, what) => {
      if (!ev) return;
      const a = byId.get(ev.leadId)?.activities.find((x) => x.id === ev.activityId);
      if (!a) err(W, `${what}: evidence activity ${ev.activityId} not found in ${ev.leadId}`);
      else if (!sourceText(a).includes(ev.quote)) err(W, `${what}: quote is not verbatim in ${ev.activityId}: "${ev.quote.slice(0, 60)}"`);
    };
    for (const m of r.mistakes ?? []) {
      m.lost.forEach((id) => lead(id, m.id, "lost"));
      m.open.forEach((id) => lead(id, m.id, "open"));
      evidence(m.evidence, m.id);
    }
    for (const [id, pm] of Object.entries(r.postmortems ?? {})) {
      lead(id, `postmortem ${id}`, "lost");
      if (!mistakeIds.has(pm.cause)) err(W, `postmortem ${id}: unknown cause ${pm.cause}`);
      if (!(pm.warnStage >= 1 && pm.warnStage <= 6)) err(W, `postmortem ${id}: warnStage must be 1-6`);
      evidence(pm.evidence, `postmortem ${id}`);
    }
    for (const l of leads) if (l.deal.stage === "closed_lost" && !r.postmortems?.[l.id]) warn(W, `no postmortem for lost ${l.id}`);
    for (const [id, wn] of Object.entries(r.wins ?? {})) {
      lead(id, `win ${id}`, "won");
      if (!mistakeIds.has(wn.avoided)) err(W, `win ${id}: unknown mistake ${wn.avoided}`);
      if (!(wn.moveStage >= 1 && wn.moveStage <= 6)) err(W, `win ${id}: moveStage must be 1-6`);
      evidence(wn.evidence, `win ${id}`);
    }
    for (const l of leads) if (l.deal.stage === "closed_won" && !r.wins?.[l.id]) warn(W, `no win analysis for won ${l.id}`);
    for (const a of r.actNow ?? []) {
      lead(a.leadId, `actNow ${a.leadId}`, "open");
      for (const m of a.mistakes) if (!mistakeIds.has(m)) err(W, `actNow ${a.leadId}: unknown mistake ${m}`);
    }
    for (const ru of r.rules ?? []) ru.catches.forEach((id) => lead(id, `rule ${ru.id}`, "lost"));
    for (const id of Object.keys(r.reps ?? {})) if (!teamIds.has(id)) err(W, `reps: ${id} is not a team member`);
  }
}

// ---------- curated deal reviews (data/coach/deals/<lead id>.json) ----------
const dealsDir = path.join(DATA, "coach", "deals");
if (!onlySlugs.length && fs.existsSync(dealsDir)) {
  const leadById = new Map(leads.map((l) => [l.id, l]));
  const field = (a, f) =>
    f === "transcript" ? (a.transcript ?? []).map((t) => t.text).join("\n") : f === "voiceMemo" ? (a.voiceMemo?.transcript ?? "") : f === "repNotes" ? (a.repNotes ?? "") : (a[f] ?? "");
  for (const f of fs.readdirSync(dealsDir).filter((f) => f.endsWith(".json"))) {
    const W = `coach/deals/${f}`;
    const r = readJson(path.join(dealsDir, f));
    const l = leadById.get(f.replace(/\.json$/, ""));
    if (!r) continue;
    if (!l) {
      err(W, "file name is not a lead id");
      continue;
    }
    for (const fd of r.findings ?? [])
      for (const [id, fl, m] of fd.ev ?? []) {
        const a = l.activities.find((x) => x.id === id);
        if (!a) err(W, `${fd.id}: activity ${id} not found`);
        else if (!field(a, fl).toLowerCase().includes(m.toLowerCase())) err(W, `${fd.id}: "${m}" is not in ${id} ${fl}`);
      }
    for (const id of Object.keys(r.reads ?? {})) if (!l.stakeholders.some((s) => s.id === id)) err(W, `reads: ${id} is not a stakeholder of ${l.id}`);
  }
}

// ---------- output ----------
if (!flags.has("--quiet")) {
  if (report.length) console.table(report);
  console.log(`materials: ${materials.length}${materialsReady ? "" : " (material references not checked)"}`);
}
if (warnings.length) console.log(`\n${warnings.length} warning(s):\n` + warnings.map((w) => "  - " + w).join("\n"));
if (errors.length) {
  console.log(`\n${errors.length} error(s):\n` + errors.map((e) => "  - " + e).join("\n"));
  process.exit(1);
}
if (flags.has("--bundle")) {
  fs.writeFileSync(path.join(DATA, "dataset.json"), JSON.stringify({ seller, materials, leads }, null, 2));
  console.log("wrote data/dataset.json");
}
console.log("\nOK: no errors");
