import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

/**
 * Analytics, each switched on by an environment variable in Vercel:
 *  - Google Analytics 4 ......... NEXT_PUBLIC_GA_ID       (e.g. G-XXXXXXXXXX)
 *  - Microsoft Clarity .......... NEXT_PUBLIC_CLARITY_ID  (heatmaps + session recordings, free)
 *  - Vercel Web Analytics ....... turn on in Vercel → Analytics (no key needed)
 */
export default function Analytics() {
  const ga = process.env.NEXT_PUBLIC_GA_ID?.trim() || "G-5MQC120XDF";
  const clarity = (process.env.NEXT_PUBLIC_CLARITY_ID || "zodo2t814c").replace(/[^a-z0-9]/gi, "");
  const onVercel = Boolean(process.env.VERCEL);
  return (
    <>
      {onVercel ? <VercelAnalytics /> : null}
      {onVercel ? <SpeedInsights /> : null}
      {ga ? <GoogleAnalytics gaId={ga} /> : null}
      {clarity ? (
        <Script id="ms-clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarity}");`}
        </Script>
      ) : null}
    </>
  );
}
