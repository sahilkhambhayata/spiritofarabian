import { useEffect } from "react";

interface AdSenseUnitProps {
  client?: string;
  slot?: string;
  format?: "auto" | "fluid" | "rectangle" | "horizontal";
  responsive?: boolean;
  layoutKey?: string;
  className?: string;
}

export default function AdSenseUnit({
  client = "ca-pub-8914525867528966",
  slot,
  format = "auto",
  responsive = true,
  layoutKey,
  className = "",
}: AdSenseUnitProps) {
  const isConfigured = slot && client && !client.includes("XXXXXXXXXXXXXXXX");

  useEffect(() => {
    if (isConfigured && typeof window !== "undefined") {
      try {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      } catch (err) {
        console.warn("AdSense push:", err);
      }
    }
  }, [isConfigured]);

  if (!isConfigured) {
    return (
      <aside
        aria-label="Advertisement Placeholder"
        className={`my-6 rounded-2xl border border-white/10 bg-black/25 p-4 text-center backdrop-blur-sm ${className}`}
      >
        <span className="text-[10px] uppercase tracking-widest text-gold/60 font-semibold block">
          Sponsored Notice · Google AdSense Space
        </span>
        <p className="mt-1 text-xs text-sand/50">
          Reserved for Google AdSense advertisement upon account verification.
        </p>
      </aside>
    );
  }

  return (
    <aside aria-label="Sponsored Content" className={`my-6 overflow-hidden text-center ${className}`}>
      <span className="text-[9px] uppercase tracking-widest text-sand/40 font-mono block mb-1">
        Advertisement
      </span>
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
        data-ad-layout-key={layoutKey}
      />
    </aside>
  );
}

