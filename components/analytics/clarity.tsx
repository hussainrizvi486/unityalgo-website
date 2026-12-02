"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Clarity from "@microsoft/clarity";

/**
 * Microsoft Clarity (session recording / heatmaps) for the PUBLIC marketing site only.
 *
 * app/layout.tsx wraps every route, so exclusion is decided here by pathname. Anything that
 * is account, admin, auth, checkout or API territory must never be recorded.
 */
export const CLARITY_DENIED_PATHS = ["/dashboard", "/admin", "/customer", "/login", "/register", "/api"] as const;

export function isClarityAllowedPath(pathname: string | null) {
  if (!pathname) return false;
  return !CLARITY_DENIED_PATHS.some((denied) => pathname === denied || pathname.startsWith(`${denied}/`));
}

const projectId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim();

export function ClarityAnalytics() {
  const pathname = usePathname();
  const started = useRef(false);
  const paused = useRef(false);

  useEffect(() => {
    if (!projectId) return;

    if (isClarityAllowedPath(pathname)) {
      if (!started.current) {
        Clarity.init(projectId);
        started.current = true;
      } else if (paused.current) {
        // Back on a public page after visiting a denied area (client-side navigation).
        Clarity.consent(true);
        paused.current = false;
      }
      return;
    }

    // Denied area: never start, and if Clarity is already running, revoke consent so it
    // stops recording and clears its cookies.
    if (started.current && !paused.current) {
      Clarity.consent(false);
      paused.current = true;
    }
  }, [pathname]);

  return null;
}
