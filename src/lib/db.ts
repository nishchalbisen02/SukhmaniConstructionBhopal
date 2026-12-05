/**
 * Lead + visitor storage.
 *  - Live site: Postgres (Neon) when DATABASE_URL is set — connect it from Vercel → Storage → Neon.
 *  - Local development without a database: a JSON file in .data/ so everything can be tested.
 *  - Live site without a database: storage is "none" and the lead API asks the visitor to use WhatsApp instead.
 */
import { neon } from "@neondatabase/serverless";
import { promises as fs } from "node:fs";
import path from "node:path";

export type LeadStatus = "new" | "contacted" | "visit_booked" | "visit_done" | "won" | "lost";
export const LEAD_STATUSES: LeadStatus[] = ["new", "contacted", "visit_booked", "visit_done", "won", "lost"];

export interface LeadInput {
  name: string;
  phone: string;
  email: string;
  package: string;
  requirement: string;
  plotSize: string;
  location: string;
  visitDate: string;
  visitSlot: string;
  design: string;
  estimate: string;
  message: string;
  lang: string;
  page: string;
  source: string;
  channel: string;
  referrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  landing: string;
  visitorId: string;
  device: string;
  ipHash: string;
}

export interface Lead extends LeadInput {
  id: number;
  createdAt: string;
  status: LeadStatus;
  notes: string;
}

export type EventType = "visit" | "call" | "whatsapp" | "lead";

export interface EventInput {
  type: EventType;
  visitorId: string;
  source: string;
  channel: string;
  page: string;
  landing: string;
  lang: string;
  device: string;
  referrer: string;
}

export interface EventRow extends EventInput {
  createdAt: string;
}

const DATABASE_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
const sql = DATABASE_URL ? neon(DATABASE_URL) : null;

export const storageMode: "postgres" | "file" | "none" = sql ? "postgres" : process.env.VERCEL ? "none" : "file";

/* ------------------------------------------------------------------ postgres */

let schemaReady: Promise<void> | null = null;
function ensureSchema() {
  if (!sql) return Promise.resolve();
  if (!schemaReady) {
    schemaReady = (async () => {
      await sql`create table if not exists leads (
        id serial primary key,
        created_at timestamptz not null default now(),
        name text not null, phone text not null, email text not null default '',
        requirement text not null default '', plot_size text not null default '', location text not null default '',
        visit_date text not null default '', visit_slot text not null default '',
        design text not null default '', estimate text not null default '', message text not null default '',
        lang text not null default '', page text not null default '',
        source text not null default '', channel text not null default '', referrer text not null default '',
        utm_source text not null default '', utm_medium text not null default '', utm_campaign text not null default '',
        landing text not null default '', visitor_id text not null default '', device text not null default '',
        ip_hash text not null default '',
        status text not null default 'new', notes text not null default ''
      )`;
      await sql`create index if not exists leads_created_idx on leads (created_at desc)`;
      await sql`alter table leads add column if not exists package text not null default ''`;
      await sql`create table if not exists events (
        id bigserial primary key,
        created_at timestamptz not null default now(),
        type text not null, visitor_id text not null default '', source text not null default '',
        channel text not null default '', page text not null default '', landing text not null default '',
        lang text not null default '', device text not null default '', referrer text not null default ''
      )`;
      await sql`create index if not exists events_created_idx on events (created_at desc)`;
    })().catch((err) => {
      schemaReady = null;
      throw err;
    });
  }
  return schemaReady;
}

type Row = Record<string, unknown>;
const str = (v: unknown) => (v == null ? "" : String(v));
const iso = (v: unknown) => (v instanceof Date ? v.toISOString() : new Date(String(v)).toISOString());

function rowToLead(r: Row): Lead {
  return {
    id: Number(r.id),
    createdAt: iso(r.created_at),
    name: str(r.name),
    phone: str(r.phone),
    email: str(r.email),
    package: str(r.package),
    requirement: str(r.requirement),
    plotSize: str(r.plot_size),
    location: str(r.location),
    visitDate: str(r.visit_date),
    visitSlot: str(r.visit_slot),
    design: str(r.design),
    estimate: str(r.estimate),
    message: str(r.message),
    lang: str(r.lang),
    page: str(r.page),
    source: str(r.source),
    channel: str(r.channel),
    referrer: str(r.referrer),
    utmSource: str(r.utm_source),
    utmMedium: str(r.utm_medium),
    utmCampaign: str(r.utm_campaign),
    landing: str(r.landing),
    visitorId: str(r.visitor_id),
    device: str(r.device),
    ipHash: str(r.ip_hash),
    status: (str(r.status) || "new") as LeadStatus,
    notes: str(r.notes),
  };
}

/* ---------------------------------------------------------------- local file */

interface FileDb {
  leads: Lead[];
  events: EventRow[];
}
const FILE = path.join(process.cwd(), ".data", "db.json");

async function readFileDb(): Promise<FileDb> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as FileDb;
  } catch {
    return { leads: [], events: [] };
  }
}
async function writeFileDb(db: FileDb) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(db, null, 2));
}

function noStorage(): never {
  throw new Error("No database connected (set DATABASE_URL).");
}

/* ------------------------------------------------------------------- public */

export async function insertLead(l: LeadInput): Promise<number> {
  if (sql) {
    await ensureSchema();
    const rows = (await sql`insert into leads (
        name, phone, email, package, requirement, plot_size, location, visit_date, visit_slot, design, estimate, message,
        lang, page, source, channel, referrer, utm_source, utm_medium, utm_campaign, landing, visitor_id, device, ip_hash)
      values (${l.name}, ${l.phone}, ${l.email}, ${l.package}, ${l.requirement}, ${l.plotSize}, ${l.location}, ${l.visitDate},
        ${l.visitSlot}, ${l.design}, ${l.estimate}, ${l.message}, ${l.lang}, ${l.page}, ${l.source}, ${l.channel},
        ${l.referrer}, ${l.utmSource}, ${l.utmMedium}, ${l.utmCampaign}, ${l.landing}, ${l.visitorId}, ${l.device},
        ${l.ipHash})
      returning id`) as Row[];
    return Number(rows[0].id);
  }
  if (storageMode === "none") noStorage();
  const db = await readFileDb();
  const id = (db.leads.reduce((m, x) => Math.max(m, x.id), 0) || 0) + 1;
  db.leads.push({ ...l, id, createdAt: new Date().toISOString(), status: "new", notes: "" });
  await writeFileDb(db);
  return id;
}

export async function insertEvent(e: EventInput) {
  if (sql) {
    await ensureSchema();
    await sql`insert into events (type, visitor_id, source, channel, page, landing, lang, device, referrer)
      values (${e.type}, ${e.visitorId}, ${e.source}, ${e.channel}, ${e.page}, ${e.landing}, ${e.lang}, ${e.device}, ${e.referrer})`;
    return;
  }
  if (storageMode === "none") return;
  const db = await readFileDb();
  db.events.push({ ...e, createdAt: new Date().toISOString() });
  await writeFileDb(db);
}

export async function countRecentLeadsByIp(ipHash: string, minutes: number) {
  const since = new Date(Date.now() - minutes * 60_000).toISOString();
  if (sql) {
    await ensureSchema();
    const rows = (await sql`select count(*)::int as n from leads where ip_hash = ${ipHash} and created_at > ${since}`) as Row[];
    return Number(rows[0].n);
  }
  if (storageMode === "none") return 0;
  const db = await readFileDb();
  return db.leads.filter((l) => l.ipHash === ipHash && l.createdAt > since).length;
}

export async function listLeads(opts: { status?: string; q?: string; since?: string; limit?: number } = {}): Promise<Lead[]> {
  const limit = Math.min(opts.limit ?? 300, 5000);
  if (sql) {
    await ensureSchema();
    const conds: string[] = [];
    const params: unknown[] = [];
    if (opts.status) {
      params.push(opts.status);
      conds.push(`status = $${params.length}`);
    }
    if (opts.q) {
      params.push(`%${opts.q}%`);
      const p = `$${params.length}`;
      conds.push(`(name ilike ${p} or phone ilike ${p} or location ilike ${p} or message ilike ${p})`);
    }
    if (opts.since) {
      params.push(opts.since);
      conds.push(`created_at > $${params.length}`);
    }
    params.push(limit);
    const where = conds.length ? `where ${conds.join(" and ")}` : "";
    const rows = (await sql.query(`select * from leads ${where} order by created_at desc limit $${params.length}`, params)) as Row[];
    return rows.map(rowToLead);
  }
  if (storageMode === "none") return [];
  const db = await readFileDb();
  const q = opts.q?.toLowerCase();
  return db.leads
    .filter((l) => !opts.status || l.status === opts.status)
    .filter((l) => !q || [l.name, l.phone, l.location, l.message].some((v) => v.toLowerCase().includes(q)))
    .filter((l) => !opts.since || l.createdAt > opts.since)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}

export async function updateLead(id: number, patch: { status?: LeadStatus; notes?: string }) {
  if (sql) {
    await ensureSchema();
    if (patch.status) await sql`update leads set status = ${patch.status} where id = ${id}`;
    if (patch.notes !== undefined) await sql`update leads set notes = ${patch.notes} where id = ${id}`;
    return;
  }
  if (storageMode === "none") noStorage();
  const db = await readFileDb();
  const lead = db.leads.find((l) => l.id === id);
  if (!lead) return;
  if (patch.status) lead.status = patch.status;
  if (patch.notes !== undefined) lead.notes = patch.notes;
  await writeFileDb(db);
}

export async function eventsSince(sinceIso: string): Promise<EventRow[]> {
  if (sql) {
    await ensureSchema();
    const rows = (await sql`select created_at, type, visitor_id, source, channel, page, landing, lang, device, referrer
      from events where created_at > ${sinceIso} order by created_at desc limit 200000`) as Row[];
    return rows.map((r) => ({
      createdAt: iso(r.created_at),
      type: str(r.type) as EventType,
      visitorId: str(r.visitor_id),
      source: str(r.source),
      channel: str(r.channel),
      page: str(r.page),
      landing: str(r.landing),
      lang: str(r.lang),
      device: str(r.device),
      referrer: str(r.referrer),
    }));
  }
  if (storageMode === "none") return [];
  const db = await readFileDb();
  return db.events.filter((e) => e.createdAt > sinceIso);
}
