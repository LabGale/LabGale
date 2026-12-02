"use client";

import { useEffect } from "react";

const BEACON_URL = "https://static.cloudflareinsights.com/beacon.min.js";
const PRODUCTION_HOSTS = new Set(["labgale.it", "www.labgale.it"]);

export function CloudflareWebAnalytics() {
  useEffect(() => {
    if (
      process.env.NODE_ENV !== "production" ||
      !PRODUCTION_HOSTS.has(window.location.hostname)
    ) {
      return;
    }

    const token = process.env.NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN;
    if (!token) {
      console.error("NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN non configurata.");
      return;
    }

    if (document.querySelector(`script[src^="${BEACON_URL}"]`)) {
      return;
    }

    const script = document.createElement("script");
    script.type = "module";
    script.src = BEACON_URL;
    script.setAttribute("data-cf-beacon", JSON.stringify({
      token,
    }));
    script.onerror = () => console.error("Impossibile caricare Cloudflare Web Analytics.");
    document.body.appendChild(script);
  }, []);

  return null;
}
