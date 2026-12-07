"use client";

/** Browser-side helpers: visitor id, where the visitor came from, and analytics events. */
import { classifySource, type SourceInfo } from "./source";

export interface Attribution extends SourceInfo {
  referrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  landing: string;
}

type Win = Window & {
  gtag?: (...args: unknown[]) => void;
  clarity?: (...args: unknown[]) => void;
};

function store(kind: "local" | "session") {
  try {
    return kind === "local" ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

export function visitorId() {
  const ls = store("local");
  let id = ls?.getItem("sk_vid") || "";
  if (!id) {
    id = (crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`).replace(/[^a-z0-9-]/gi, "").slice(0, 36);
    ls?.setItem("sk_vid", id);
  }
  return id;
}

/** Works out the source once per browser session and remembers it. Returns [attribution, isNewSession]. */
export function sessionAttribution(): [Attribution, boolean] {
  const ss = store("session");
  const saved = ss?.getItem("sk_attr");
  if (saved) {
    try {
      return [JSON.parse(saved) as Attribution, false];
    } catch {
      /* fall through */
    }
  }
  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get("utm_source") || "";
  const utmMedium = params.get("utm_medium") || "";
  const utmCampaign = params.get("utm_campaign") || "";
  const referrer = document.referrer || "";
  const info = classifySource(referrer, utmSource, utmMedium, window.location.hostname);
  const attr: Attribution = {
    ...info,
    referrer: referrer.slice(0, 300),
    utmSource: utmSource.slice(0, 80),
    utmMedium: utmMedium.slice(0, 80),
    utmCampaign: utmCampaign.slice(0, 80),
    landing: window.location.pathname.slice(0, 200),
  };
  ss?.setItem("sk_attr", JSON.stringify(attr));
  return [attr, true];
}

export function sendEvent(type: "visit" | "call" | "whatsapp", lang: string) {
  const [attr] = sessionAttribution();
  const body = JSON.stringify({
    type,
    visitorId: visitorId(),
    source: attr.source,
    channel: attr.channel,
    referrer: attr.referrer,
    landing: attr.landing,
    page: window.location.pathname,
    lang,
  });
  try {
    if (navigator.sendBeacon?.("/api/track", new Blob([body], { type: "text/plain" }))) return;
  } catch {
    /* fall back to fetch */
  }
  fetch("/api/track", { method: "POST", body, keepalive: true, headers: { "Content-Type": "text/plain" } }).catch(() => {});
}

/** Sends a named event to Google Analytics 4 and Microsoft Clarity (when they are set up). */
export function track(name: string, params: Record<string, unknown> = {}) {
  const w = window as Win;
  try {
    w.gtag?.("event", name, params);
  } catch {
    /* ignore */
  }
  try {
    w.clarity?.("event", name);
  } catch {
    /* ignore */
  }
}

export interface Prefill {
  design?: string;
  designLabel?: string;
  estimate?: string;
  pkg?: string;
  /** "new_house" | "renovation" | "interior" | "commercial" */
  need?: string;
  plot?: string;
}

/** Fills the booking form (design chosen / estimate) and scrolls to it. */
export function openBooking(prefill: Prefill = {}) {
  window.dispatchEvent(new CustomEvent<Prefill>("sk:prefill", { detail: prefill }));
  const el = document.getElementById("book");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
