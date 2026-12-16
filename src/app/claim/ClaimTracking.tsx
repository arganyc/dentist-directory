"use client";

import { useEffect } from "react";

// Claim-page only. This component is imported only by /claim; it is not in
// the root layout. Events carry no parameters, so no form contents, contact
// details, NPI, practice, address, dentist ID, or claim ID are sent to Meta.
export const CLAIM_META_PIXEL_ID = "2189810598590452";

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
  push: Fbq;
  disablePushState?: boolean;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

function fbq(): Fbq | undefined {
  return typeof window === "undefined" ? undefined : window.fbq;
}

export function trackClaimStart() {
  fbq()?.("trackCustom", "ClaimStart");
}

export function trackClaimLead() {
  fbq()?.("track", "Lead");
}

export default function ClaimTracking() {
  useEffect(() => {
    if (window.fbq) return;

    // The server has already read the claim parameters into props. Remove
    // listing-identifying parameters before Meta loads so the page address
    // it receives cannot contain a practice slug, city, or source value.
    const url = new URL(window.location.href);
    for (const key of ["practice", "city", "source"]) url.searchParams.delete(key);
    window.history.replaceState(window.history.state, "", url);

    const queue = function (...args: unknown[]) {
      if (queue.callMethod) queue.callMethod(...args);
      else queue.queue.push(args);
    } as Fbq;
    queue.queue = [];
    queue.loaded = true;
    queue.version = "2.0";
    queue.push = queue;
    // No automatic PageView on later client-side navigation.
    queue.disablePushState = true;
    window.fbq = queue;
    window._fbq = queue;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);

    // Disable Meta automatic configuration / automatic event detection in
    // code before init. Automatic advanced matching and automatic detailed
    // page/product information must also remain off in Events Manager.
    queue("set", "autoConfig", false, CLAIM_META_PIXEL_ID);
    queue("init", CLAIM_META_PIXEL_ID);
    queue("track", "PageView");
  }, []);

  return null;
}
