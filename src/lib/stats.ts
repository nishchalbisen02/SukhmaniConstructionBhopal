import { eventsSince, listLeads, type EventRow, type Lead } from "./db";

export const istDate = (iso: string | Date) => new Date(iso).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

function countVisitors(events: EventRow[]) {
  const ids = new Set<string>();
  let anon = 0;
  for (const e of events) {
    if (e.type !== "visit") continue;
    if (e.visitorId) ids.add(e.visitorId);
    else anon++;
  }
  return ids.size + anon;
}

export interface Window {
  visitors: number;
  leads: number;
  calls: number;
  whatsapp: number;
}

export interface SourceRow {
  source: string;
  channel: string;
  visitors: number;
  leads: number;
  calls: number;
}

export async function dashboardStats() {
  const now = Date.now();
  const since30 = new Date(now - 30 * 86400_000).toISOString();
  const [events, leads30] = await Promise.all([eventsSince(since30), listLeads({ since: since30, limit: 5000 })]);
  const today = istDate(new Date());
  const since7 = new Date(now - 7 * 86400_000).toISOString();

  const windowFor = (filterEvents: (e: EventRow) => boolean, filterLeads: (l: Lead) => boolean): Window => {
    const ev = events.filter(filterEvents);
    return {
      visitors: countVisitors(ev),
      leads: leads30.filter(filterLeads).length,
      calls: ev.filter((e) => e.type === "call").length,
      whatsapp: ev.filter((e) => e.type === "whatsapp").length,
    };
  };

  const windows = {
    today: windowFor((e) => istDate(e.createdAt) === today, (l) => istDate(l.createdAt) === today),
    week: windowFor((e) => e.createdAt > since7, (l) => l.createdAt > since7),
    month: windowFor(() => true, () => true),
  };

  const map = new Map<string, SourceRow & { ids: Set<string> }>();
  const row = (source: string, channel: string) => {
    const key = `${channel}|${source}`;
    let r = map.get(key);
    if (!r) {
      r = { source: source || "Direct", channel: channel || "Direct", visitors: 0, leads: 0, calls: 0, ids: new Set() };
      map.set(key, r);
    }
    return r;
  };
  for (const e of events) {
    const r = row(e.source, e.channel);
    if (e.type === "visit") {
      if (e.visitorId) r.ids.add(e.visitorId);
      else r.visitors++;
    } else if (e.type === "call" || e.type === "whatsapp") r.calls++;
  }
  for (const l of leads30) row(l.source, l.channel).leads++;
  const sources: SourceRow[] = [...map.values()]
    .map(({ ids, ...r }) => ({ ...r, visitors: r.visitors + ids.size }))
    .sort((a, b) => b.leads - a.leads || b.visitors - a.visitors);

  const pages = new Map<string, number>();
  for (const e of events) if (e.type === "visit") pages.set(e.landing || e.page, (pages.get(e.landing || e.page) || 0) + 1);
  const landingPages = [...pages.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);

  const devices = { mobile: 0, desktop: 0, tablet: 0 } as Record<string, number>;
  for (const e of events) if (e.type === "visit") devices[e.device || "mobile"] = (devices[e.device || "mobile"] || 0) + 1;

  return { windows, sources, landingPages, devices, today };
}
