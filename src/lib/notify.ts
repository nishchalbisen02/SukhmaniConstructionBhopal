import type { LeadInput } from "./db";

/**
 * Optional instant alerts when a new lead arrives (the admin panel always has the lead anyway).
 *  - Email: set RESEND_API_KEY + LEAD_NOTIFY_EMAIL (comma-separated) [+ LEAD_FROM_EMAIL].
 *  - WhatsApp Cloud API: set WHATSAPP_TOKEN + WHATSAPP_PHONE_ID + OWNER_WHATSAPP_NUMBER (e.g. 919893116377).
 */
export async function notifyNewLead(lead: LeadInput & { id: number }) {
  const lines = [
    `New lead #${lead.id} — Sukhmani Construction`,
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    lead.email && `Email: ${lead.email}`,
    lead.package && `Package: ${lead.package}`,
    lead.requirement && `Wants: ${lead.requirement}`,
    lead.visitDate && `Visit: ${lead.visitDate} ${lead.visitSlot}`,
    lead.plotSize && `Plot: ${lead.plotSize}`,
    lead.location && `Area: ${lead.location}`,
    lead.design && `Design: ${lead.design}`,
    lead.estimate && `Estimate: ${lead.estimate}`,
    lead.message && `Message: ${lead.message}`,
    `Came from: ${lead.source} (${lead.channel})`,
  ].filter(Boolean) as string[];
  const text = lines.join("\n");
  const tasks: Promise<unknown>[] = [];

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_EMAIL;
  if (resendKey && to) {
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.LEAD_FROM_EMAIL || "Sukhmani Leads <onboarding@resend.dev>",
          to: to.split(",").map((s) => s.trim()),
          subject: `New lead: ${lead.name} (${lead.phone})`,
          text,
        }),
      }),
    );
  }

  const waToken = process.env.WHATSAPP_TOKEN;
  const waPhoneId = process.env.WHATSAPP_PHONE_ID;
  const owner = process.env.OWNER_WHATSAPP_NUMBER;
  if (waToken && waPhoneId && owner) {
    tasks.push(
      fetch(`https://graph.facebook.com/v20.0/${waPhoneId}/messages`, {
        method: "POST",
        headers: { Authorization: `Bearer ${waToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({ messaging_product: "whatsapp", to: owner, type: "text", text: { body: text } }),
      }),
    );
  }

  const results = await Promise.allSettled(tasks);
  for (const r of results) if (r.status === "rejected") console.error("lead notify failed", r.reason);
}
