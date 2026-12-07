import type { Metadata, Viewport } from "next";
import "../globals.css";
import Analytics from "@/components/Analytics";
import Tracker from "@/components/Tracker";
import { poppins } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };

export const viewport: Viewport = { themeColor: "#024d87", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi-Latn" className={poppins.variable}>
      <body className="font-sans">
        {children}
        <Tracker lang="hi" />
        <Analytics />
      </body>
    </html>
  );
}
