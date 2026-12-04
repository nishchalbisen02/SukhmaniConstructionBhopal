"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { endAdminSession, isAdmin, passwordMatches, startAdminSession } from "@/lib/auth";
import { LEAD_STATUSES, updateLead, type LeadStatus } from "@/lib/db";

export async function login(formData: FormData) {
  const password = String(formData.get("password") || "");
  if (!passwordMatches(password)) {
    await new Promise((r) => setTimeout(r, 900)); // slow down password guessing
    redirect("/admin?error=1");
  }
  await startAdminSession();
  redirect("/admin");
}

export async function logout() {
  await endAdminSession();
  redirect("/admin");
}

export async function saveLead(formData: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const id = Number(formData.get("id"));
  const status = String(formData.get("status") || "") as LeadStatus;
  const notes = String(formData.get("notes") || "").slice(0, 2000);
  if (!Number.isInteger(id) || id <= 0) return;
  await updateLead(id, { status: LEAD_STATUSES.includes(status) ? status : undefined, notes });
  revalidatePath("/admin");
}
