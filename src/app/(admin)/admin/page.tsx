import Link from "next/link";
import { adminConfigured, isAdmin } from "@/lib/auth";
import { LEAD_STATUSES, listLeads, storageMode, type Lead, type LeadStatus } from "@/lib/db";
import { dashboardStats } from "@/lib/stats";
import { waLink } from "@/lib/site";
import { login, logout, saveLead } from "./actions";

export const dynamic = "force-dynamic";

const STATUS_LABEL: Record<LeadStatus, string> = {
  new: "New / Naya",
  contacted: "Called / Baat hui",
  visit_booked: "Visit fixed / Visit tay",
  visit_done: "Visit done / Visit hui",
  won: "Order won / Kaam mila",
  lost: "Not interested / Nahi",
};
const STATUS_COLOR: Record<LeadStatus, string> = {
  new: "bg-amber-100 text-amber-900",
  contacted: "bg-navy-100 text-navy-900",
  visit_booked: "bg-sky-100 text-sky-900",
  visit_done: "bg-indigo-100 text-indigo-900",
  won: "bg-green-100 text-green-900",
  lost: "bg-gray-200 text-gray-700",
};
const NEED_LABEL: Record<string, string> = {
  new_house: "New house",
  renovation: "Renovation / new floor",
  interior: "Interior",
  commercial: "Shop + house",
  farm_house: "Farm house",
  structure_design: "Structure design",
  building_permission: "Building permission",
};
const SLOT_LABEL: Record<string, string> = { morning: "Morning 9–12", afternoon: "Afternoon 12–4", evening: "Evening 4–7" };
const CHANNEL_COLOR: Record<string, string> = {
  AI: "bg-purple-100 text-purple-900",
  Search: "bg-sky-100 text-sky-900",
  Maps: "bg-green-100 text-green-900",
  Social: "bg-pink-100 text-pink-900",
  WhatsApp: "bg-emerald-100 text-emerald-900",
  Ads: "bg-orange-100 text-orange-900",
  Referral: "bg-gray-100 text-gray-800",
  Direct: "bg-gray-100 text-gray-800",
};

const fmtTime = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
const fmtDay = (ymd: string) =>
  new Date(`${ymd}T12:00:00+05:30`).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", weekday: "short", day: "numeric", month: "short" });

function Login({ error }: { error: boolean }) {
  return (
    <main className="grid min-h-screen place-items-center p-4">
      <form action={login} className="card w-full max-w-sm p-6 shadow-lg">
        <h1 className="text-2xl">Leads Dashboard</h1>
        <p className="mt-1 text-muted">Sukhmani Construction — owner login</p>
        <label htmlFor="pw" className="label mt-5">
          Password
        </label>
        <input id="pw" name="password" type="password" className="field" autoComplete="current-password" required autoFocus />
        {error ? <p className="mt-2 font-semibold text-err">Wrong password. Try again.</p> : null}
        <button className="btn btn-navy mt-4 w-full">Open dashboard</button>
      </form>
    </main>
  );
}

function SetupNeeded() {
  return (
    <main className="grid min-h-screen place-items-center p-4">
      <div className="card max-w-md p-6">
        <h1 className="text-2xl">Admin password not set</h1>
        <p className="mt-2">
          In Vercel → Project → Settings → Environment Variables, add <code className="rounded bg-navy-100 px-1">ADMIN_PASSWORD</code> (a long password
          only you know), then redeploy.
        </p>
      </div>
    </main>
  );
}

function Stat({ label, value, sub }: { label: string; value: number | string; sub?: string }) {
  return (
    <div className="card p-4">
      <p className="text-sm font-semibold text-muted">{label}</p>
      <p className="text-3xl font-extrabold text-navy-900">{value}</p>
      {sub ? <p className="text-sm text-muted">{sub}</p> : null}
    </div>
  );
}

function LeadCard({ l }: { l: Lead }) {
  const greet = `Namaste ${l.name} ji, Sukhmani Construction se baat kar rahe hain. Aapke free consultation ke liye message kiya hai.`;
  const wa = waLink(greet).replace(/wa\.me\/\d+/, `wa.me/91${l.phone}`);
  return (
    <article className="card p-4">
      <div className="flex flex-wrap items-start gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-xl">{l.name}</h3>
          <p className="text-sm text-muted">
            #{l.id} · {fmtTime(l.createdAt)} · {l.device || "—"} · {l.lang === "hi" ? "Hindi" : "English"}
          </p>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-sm font-bold ${STATUS_COLOR[l.status] || ""}`}>{STATUS_LABEL[l.status] || l.status}</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <a href={`tel:+91${l.phone}`} className="btn btn-navy !min-h-12 !text-base">
          📞 {l.phone}
        </a>
        <a href={wa} target="_blank" rel="noopener" className="btn btn-wa !min-h-12 !text-base">
          💬 WhatsApp
        </a>
      </div>
      <dl className="mt-3 grid gap-x-4 gap-y-1 text-base sm:grid-cols-2">
        {l.visitDate || l.visitSlot ? (
          <div className="sm:col-span-2">
            <dt className="inline font-semibold">Site visit: </dt>
            <dd className="inline font-bold text-navy-700">
              {l.visitDate ? fmtDay(l.visitDate) : "Any day"}
              {l.visitSlot ? `, ${SLOT_LABEL[l.visitSlot] || l.visitSlot}` : ""}
            </dd>
          </div>
        ) : null}
        {l.package ? (
          <div className="sm:col-span-2">
            <dt className="inline font-semibold">Package: </dt>
            <dd className="inline font-bold text-navy-700">{l.package}</dd>
          </div>
        ) : null}
        {l.requirement ? (
          <div>
            <dt className="inline font-semibold">Wants: </dt>
            <dd className="inline">{NEED_LABEL[l.requirement] || l.requirement}</dd>
          </div>
        ) : null}
        {l.plotSize ? (
          <div>
            <dt className="inline font-semibold">Plot: </dt>
            <dd className="inline">{l.plotSize}</dd>
          </div>
        ) : null}
        {l.location ? (
          <div>
            <dt className="inline font-semibold">Area: </dt>
            <dd className="inline">{l.location}</dd>
          </div>
        ) : null}
        {l.email ? (
          <div>
            <dt className="inline font-semibold">Email: </dt>
            <dd className="inline break-all">{l.email}</dd>
          </div>
        ) : null}
        {l.design ? (
          <div className="sm:col-span-2">
            <dt className="inline font-semibold">Liked design: </dt>
            <dd className="inline">{l.design}</dd>
          </div>
        ) : null}
        {l.estimate ? (
          <div className="sm:col-span-2">
            <dt className="inline font-semibold">Estimate seen: </dt>
            <dd className="inline">{l.estimate}</dd>
          </div>
        ) : null}
        {l.message ? (
          <div className="sm:col-span-2">
            <dt className="inline font-semibold">Message: </dt>
            <dd className="inline">{l.message}</dd>
          </div>
        ) : null}
        <div className="sm:col-span-2">
          <dt className="inline font-semibold">Came from: </dt>
          <dd className="inline">
            <span className={`rounded px-1.5 py-0.5 text-sm font-bold ${CHANNEL_COLOR[l.channel] || ""}`}>{l.channel || "Direct"}</span>
            {l.source && l.source !== l.channel ? ` ${l.source}` : ""}
            {l.landing ? <span className="text-muted"> → landed on {l.landing}</span> : null}
            {l.utmCampaign ? <span className="text-muted"> (campaign: {l.utmCampaign})</span> : null}
          </dd>
        </div>
      </dl>
      {/* key: remount after saving so the dropdown shows the saved status */}
      <form key={`${l.status}|${l.notes}`} action={saveLead} className="mt-3 grid gap-2 border-t border-navy-100 pt-3 sm:grid-cols-[14rem_1fr_auto]">
        <input type="hidden" name="id" value={l.id} />
        <label className="sr-only" htmlFor={`st-${l.id}`}>
          Status
        </label>
        <select id={`st-${l.id}`} name="status" defaultValue={l.status} className="field !min-h-12 !text-base">
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABEL[s]}
            </option>
          ))}
        </select>
        <label className="sr-only" htmlFor={`nt-${l.id}`}>
          Notes
        </label>
        <input id={`nt-${l.id}`} name="notes" defaultValue={l.notes} placeholder="Notes (e.g. called, visit Sunday 11am)" className="field !min-h-12 !text-base" />
        <button className="btn btn-outline !min-h-12 !text-base">Save</button>
      </form>
    </article>
  );
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ status?: string; q?: string; error?: string }> }) {
  const sp = await searchParams;
  if (!adminConfigured()) return <SetupNeeded />;
  if (!(await isAdmin())) return <Login error={sp.error === "1"} />;

  const status = LEAD_STATUSES.includes(sp.status as LeadStatus) ? (sp.status as LeadStatus) : undefined;
  const q = (sp.q || "").trim().slice(0, 60);
  const [leads, stats, allRecent] = await Promise.all([listLeads({ status, q, limit: 300 }), dashboardStats(), listLeads({ limit: 1000 })]);
  const { windows, sources, landingPages, devices, today } = stats;
  const upcoming = allRecent
    .filter((l) => l.visitDate && l.visitDate >= today && l.status !== "lost")
    .sort((a, b) => (a.visitDate + a.visitSlot).localeCompare(b.visitDate + b.visitSlot));
  // Share of unique visitors who booked (one person booking twice counts once).
  const bookers = new Set(allRecent.filter((l) => Date.now() - Date.parse(l.createdAt) < 30 * 86400_000).map((l) => l.visitorId || `lead-${l.id}`)).size;
  const conv = windows.month.visitors ? Math.min(100, (bookers / windows.month.visitors) * 100).toFixed(1) : "0";
  const aiVisitors = sources.filter((s) => s.channel === "AI").reduce((n, s) => n + s.visitors, 0);
  const aiLeads = sources.filter((s) => s.channel === "AI").reduce((n, s) => n + s.leads, 0);

  return (
    <div className="pb-16">
      <header className="sticky top-0 z-10 bg-navy-900 text-white shadow">
        <div className="wrap flex h-16 items-center gap-3">
          <h1 className="flex-1 text-xl text-white">Leads</h1>
          <a href="/api/admin/export" className="rounded-lg border-2 border-white/70 px-3 py-1.5 text-base font-bold">
            ⬇ Excel/CSV
          </a>
          <form action={logout}>
            <button className="rounded-lg bg-white px-3 py-1.5 text-base font-bold text-navy-900">Logout</button>
          </form>
        </div>
      </header>

      <main className="wrap mt-5 space-y-8">
        {storageMode !== "postgres" ? (
          <div className="rounded-xl border-2 border-amber-400 bg-amber-50 p-4 text-base" role="alert">
            {storageMode === "file" ? (
              <p>
                <b>Test mode:</b> leads are saved in a local file on this computer. On the live site connect a database (Vercel → Storage → Neon).
              </p>
            ) : (
              <p>
                <b>Database not connected!</b> New leads are NOT being saved. Open Vercel → this project → Storage → connect <b>Neon Postgres</b>, then
                redeploy. Until then visitors are asked to send their details on WhatsApp.
              </p>
            )}
          </div>
        ) : null}

        <section aria-labelledby="h-today">
          <h2 id="h-today" className="text-2xl">
            Overview
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
            <Stat label="Visitors today" value={windows.today.visitors} sub={`7 days: ${windows.week.visitors} · 30 days: ${windows.month.visitors}`} />
            <Stat label="Leads today" value={windows.today.leads} sub={`7 days: ${windows.week.leads} · 30 days: ${windows.month.leads}`} />
            <Stat label="Call taps (30 days)" value={windows.month.calls} sub={`WhatsApp taps: ${windows.month.whatsapp}`} />
            <Stat label="Visitor → lead (30 days)" value={`${conv}%`} sub={`From AI assistants: ${aiVisitors} visitors, ${aiLeads} leads`} />
          </div>
        </section>

        <section aria-labelledby="h-upcoming">
          <h2 id="h-upcoming" className="text-2xl">
            Upcoming site visits ({upcoming.length})
          </h2>
          {upcoming.length ? (
            <ul className="mt-3 space-y-2">
              {upcoming.slice(0, 20).map((l) => (
                <li key={l.id} className="card flex flex-wrap items-center gap-3 p-3">
                  <span className="rounded-lg bg-navy-900 px-2.5 py-1 font-bold text-white">
                    {l.visitDate === today ? "TODAY" : fmtDay(l.visitDate)}
                  </span>
                  <span className="font-semibold">{SLOT_LABEL[l.visitSlot] || "Any time"}</span>
                  <span className="flex-1 font-bold">
                    {l.name} {l.location ? <span className="font-normal text-muted">· {l.location}</span> : null}
                  </span>
                  <a href={`tel:+91${l.phone}`} className="font-bold text-navy-700 underline">
                    {l.phone}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-muted">No upcoming visits chosen yet.</p>
          )}
        </section>

        <section aria-labelledby="h-sources">
          <h2 id="h-sources" className="text-2xl">
            Where visitors come from (30 days)
          </h2>
          <div className="mt-3 overflow-x-auto rounded-xl border border-navy-100 bg-white">
            <table className="w-full min-w-[30rem] text-left text-base">
              <thead className="bg-navy-100 text-navy-900">
                <tr>
                  <th className="p-2.5">Source</th>
                  <th className="p-2.5">Visitors</th>
                  <th className="p-2.5">Call/WA taps</th>
                  <th className="p-2.5">Leads</th>
                </tr>
              </thead>
              <tbody>
                {sources.length ? (
                  sources.map((s) => (
                    <tr key={`${s.channel}-${s.source}`} className="border-t border-navy-100">
                      <td className="p-2.5">
                        <span className={`mr-2 rounded px-1.5 py-0.5 text-sm font-bold ${CHANNEL_COLOR[s.channel] || ""}`}>{s.channel}</span>
                        {s.source}
                      </td>
                      <td className="p-2.5">{s.visitors}</td>
                      <td className="p-2.5">{s.calls}</td>
                      <td className="p-2.5 font-bold">{s.leads}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="p-3 text-muted">
                      No visits recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div className="card p-4">
              <h3 className="text-lg">Top landing pages</h3>
              <ul className="mt-2 space-y-1 text-base">
                {landingPages.length ? (
                  landingPages.map(([p, n]) => (
                    <li key={p} className="flex justify-between gap-3">
                      <span className="truncate">{p || "/"}</span>
                      <b>{n}</b>
                    </li>
                  ))
                ) : (
                  <li className="text-muted">—</li>
                )}
              </ul>
            </div>
            <div className="card p-4">
              <h3 className="text-lg">Devices (visits)</h3>
              <ul className="mt-2 space-y-1 text-base">
                {Object.entries(devices).map(([d, n]) => (
                  <li key={d} className="flex justify-between">
                    <span className="capitalize">{d}</span>
                    <b>{n}</b>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="h-leads">
          <h2 id="h-leads" className="text-2xl">
            All leads
          </h2>
          <nav aria-label="Filter by status" className="mt-3 flex flex-wrap gap-2">
            <Link href="/admin" className="chip !min-h-10 !text-base" aria-pressed={!status}>
              All
            </Link>
            {LEAD_STATUSES.map((s) => (
              <Link key={s} href={`/admin?status=${s}`} className="chip !min-h-10 !text-base" aria-pressed={status === s}>
                {STATUS_LABEL[s]}
              </Link>
            ))}
          </nav>
          <form className="mt-3 flex gap-2" action="/admin">
            {status ? <input type="hidden" name="status" value={status} /> : null}
            <label htmlFor="q" className="sr-only">
              Search
            </label>
            <input id="q" name="q" defaultValue={q} placeholder="Search name, phone, area…" className="field !min-h-12 !text-base" />
            <button className="btn btn-navy !min-h-12 !text-base">Search</button>
          </form>
          <p className="mt-3 text-muted">{leads.length} lead(s)</p>
          <div className="mt-2 grid gap-3 lg:grid-cols-2">
            {leads.map((l) => (
              <LeadCard key={l.id} l={l} />
            ))}
          </div>
          {!leads.length ? <p className="card mt-2 p-6 text-center text-muted">No leads yet.</p> : null}
        </section>
      </main>
    </div>
  );
}
