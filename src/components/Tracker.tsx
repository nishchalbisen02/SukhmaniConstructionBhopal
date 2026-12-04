"use client";

import { useEffect } from "react";
import { sendEvent, sessionAttribution, track } from "@/lib/client";

/**
 * First-party visitor tracking for the admin panel:
 *  - one "visit" per browser session, with where the visitor came from (Google, ChatGPT, WhatsApp…)
 *  - every tap on a Call or WhatsApp button
 */
export default function Tracker({ lang }: { lang: string }) {
  useEffect(() => {
    const [, isNew] = sessionAttribution();
    if (isNew) sendEvent("visit", lang);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        sendEvent("call", lang);
        track("call_click", { lang, page: window.location.pathname });
      } else if (href.includes("wa.me/")) {
        sendEvent("whatsapp", lang);
        track("whatsapp_click", { lang, page: window.location.pathname });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [lang]);

  return null;
}
