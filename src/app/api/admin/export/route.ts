import { isAdmin } from "@/lib/auth";
import { listLeads } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COLUMNS = [
  ["id", "ID"],
  ["createdAt", "Date"],
  ["status", "Status"],
  ["name", "Name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["package", "Package"],
  ["requirement", "Wants"],
  ["visitDate", "Visit date"],
  ["visitSlot", "Visit time"],
  ["plotSize", "Plot"],
  ["location", "Area"],
  ["design", "Design"],
  ["estimate", "Estimate"],
  ["message", "Message"],
  ["source", "Came from"],
  ["channel", "Channel"],
  ["landing", "Landing page"],
  ["device", "Device"],
  ["lang", "Language"],
  ["notes", "Notes"],
] as const;

function cell(v: unknown) {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // stop spreadsheet formula injection
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET() {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });
  const leads = await listLeads({ limit: 5000 });
  const rows = [
    COLUMNS.map(([, h]) => cell(h)).join(","),
    ...leads.map((l) =>
      COLUMNS.map(([k]) =>
        cell(k === "createdAt" ? new Date(l.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) : l[k as keyof typeof l]),
      ).join(","),
    ),
  ];
  const date = new Date().toISOString().slice(0, 10);
  // BOM so Excel shows Hindi names correctly.
  return new Response("﻿" + rows.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="sukhmani-leads-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
