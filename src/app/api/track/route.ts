import { insertEvent, storageMode, type EventType } from "@/lib/db";
import { BOT_RE, classifySource, deviceFromUA, type Channel } from "@/lib/source";

export const runtime = "nodejs";

const TYPES = new Set<EventType>(["visit", "call", "whatsapp"]);
const CHANNELS = new Set<Channel>(["AI", "Search", "Maps", "Social", "WhatsApp", "Ads", "Referral", "Direct"]);
const noContent = () => new Response(null, { status: 204 });

/** Receives the small "visit / call tap / WhatsApp tap" beacons sent by the Tracker component. */
export async function POST(req: Request) {
  if (storageMode === "none") return noContent();
  const ua = req.headers.get("user-agent") || "";
  if (!ua || BOT_RE.test(ua)) return noContent();

  let b: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 4000) return noContent();
    b = JSON.parse(text) as Record<string, unknown>;
  } catch {
    return noContent();
  }
  const s = (k: string, max: number) => (typeof b[k] === "string" ? (b[k] as string).slice(0, max) : "");
  const type = s("type", 12) as EventType;
  if (!TYPES.has(type)) return noContent();

  const referrer = s("referrer", 300);
  const sentChannel = s("channel", 20) as Channel;
  const src = CHANNELS.has(sentChannel) && s("source", 60) ? { source: s("source", 60), channel: sentChannel } : classifySource(referrer);

  try {
    await insertEvent({
      type,
      visitorId: s("visitorId", 40),
      source: src.source,
      channel: src.channel,
      page: s("page", 200),
      landing: s("landing", 200),
      lang: s("lang", 2) === "hi" ? "hi" : "en",
      device: deviceFromUA(ua),
      referrer,
    });
  } catch (err) {
    console.error("track failed", err);
  }
  return noContent();
}
