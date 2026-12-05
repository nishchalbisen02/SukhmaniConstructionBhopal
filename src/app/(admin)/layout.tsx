import type { Metadata, Viewport } from "next";
import "../globals.css";
import { poppins } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Leads Dashboard — Sukhmani Construction",
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = { themeColor: "#024d87", width: "device-width", initialScale: 1 };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="min-h-screen bg-navy-50 font-sans">{children}</body>
    </html>
  );
}
