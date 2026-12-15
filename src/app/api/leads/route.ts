import { NextResponse, after } from "next/server";
import { createHash } from "node:crypto";
import { countRecentLeadsByIp, insertEvent, insertLead, storageMode, type LeadInput } from "@/lib/db";
import { notifyNewLead } from "@/lib/notify";
import { classifySource, deviceFromUA, type Channel } from "@/lib/source";

export const runtime = "nodejs";

const REQUIREMENTS = new Set(["new_house", "renovation", "interior", "commercial", "farm_house", "structure_design", "building_permission"]);
const SLOTS = new Set(["morning", "afternoon", "evening"]);
const CHANNELS = new Set<Channel>(["AI", "Search", "Maps", "Social", "WhatsApp", "Ads", "Referral", "Direct"]);

function normalizePhone(raw: string) {
  let d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : "";
}

const fail = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return fail("invalid_json");
  }
  const s = (k: string, max: number) => (typeof body[k] === "string" ? (body[k] as string).trim().slice(0, max) : "");

  // Spam traps: bots fill the hidden "website" field or submit instantly. Pretend success, save nothing.
  const elapsed = Number(body.elapsed);
  if (s("website", 200) || !(elapsed >= 1200)) return NextResponse.json({ ok: true });

  const name = s("name", 80);
  const phone = normalizePhone(s("phone", 20));
  const email = s("email", 100);
  if (name.length < 2) return fail("name");
  if (!phone) return fail("phone");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("email");

  if (storageMode === "none") {
    console.error("Lead received but no database is connected — set DATABASE_URL. Lead phone:", phone);
    return fail("storage", 503);
  }

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  const ipHash = createHash("sha256").update(`${ip}:${process.env.ADMIN_SECRET || "sukhmani"}`).digest("hex").slice(0, 16);
  if ((await countRecentLeadsByIp(ipHash, 60)) >= 8) return fail("too_many", 429);

  const ua = req.headers.get("user-agent") || "";
  const referrer = s("referrer", 300);
  const utmSource = s("utmSource", 80);
  const utmMedium = s("utmMedium", 80);
  // Trust the browser's classification only if it is one we know; otherwise work it out again here.
  const sentChannel = s("channel", 20) as Channel;
  const src = CHANNELS.has(sentChannel) && s("source", 60) ? { source: s("source", 60), channel: sentChannel } : classifySource(referrer, utmSource, utmMedium);

  const visitDate = /^\d{4}-\d{2}-\d{2}$/.test(s("visitDate", 10)) ? s("visitDate", 10) : "";
  const lead: LeadInput = {
    name,
    phone,
    email,
    package: s("package", 60),
    requirement: REQUIREMENTS.has(s("requirement", 20)) ? s("requirement", 20) : "",
    plotSize: s("plotSize", 40),
    location: s("location", 80),
    visitDate,
    visitSlot: SLOTS.has(s("visitSlot", 12)) ? s("visitSlot", 12) : "",
    design: s("design", 120),
    estimate: s("estimate", 120),
    message: s("message", 500),
    lang: s("lang", 2) === "hi" ? "hi" : "en",
    page: s("page", 200),
    source: src.source,
    channel: src.channel,
    referrer,
    utmSource,
    utmMedium,
    utmCampaign: s("utmCampaign", 80),
    landing: s("landing", 200),
    visitorId: s("visitorId", 40),
    device: deviceFromUA(ua),
    ipHash,
  };

  let id: number;
  try {
    id = await insertLead(lead);
  } catch (err) {
    console.error("insertLead failed", err);
    return fail("storage", 503);
  }

  after(async () => {
    try {
      await insertEvent({
        type: "lead",
        visitorId: lead.visitorId,
        source: lead.source,
        channel: lead.channel,
        page: lead.page,
        landing: lead.landing,
        lang: lead.lang,
        device: lead.device,
        referrer: lead.referrer,
      });
    } catch (err) {
      console.error("lead event failed", err);
    }
    await notifyNewLead({ ...lead, id });
  });

  return NextResponse.json({ ok: true, id });
}
