import { NextResponse, type NextRequest } from "next/server";
import { slugify } from "./lib/dentists";
import {
  codeFromDentistsPathParam,
  stateListingPathForDentistsSegment,
  stateSlugFromDentistsCode,
} from "./lib/dentists-route-resolution";

// WP-2: every redirect below is a permanent canonicalisation (legacy
// query URLs and non-canonical state/city slugs -> the canonical path),
// so they answer 308 instead of NextResponse.redirect's default 307.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const { pathname, searchParams } = url;
  const hasStateQuery = searchParams.has("state");
  const hasCityQuery = searchParams.has("city");
  const stateQuery = searchParams.get("state") ?? "";
  const cityQuery = searchParams.get("city") ?? "";
  const pathSegments = pathname.split("/").filter(Boolean);

  if (pathname === "/dentists" && hasStateQuery) {
    const stateCode = codeFromDentistsPathParam(stateQuery) ?? stateQuery.toUpperCase();
    const stateSlug = stateSlugFromDentistsCode(stateCode);
    if (hasCityQuery && cityQuery) {
      const citySlug = slugify(cityQuery);
      const dest = new URL(`/dentists/${stateSlug}/${citySlug}`, request.url);
      if (searchParams.has("page")) {
        dest.searchParams.set("page", searchParams.get("page") ?? "1");
      }
      return NextResponse.redirect(dest, 308);
    }
    const dest = new URL(`/dentists/${stateSlug}`, request.url);
    if (searchParams.has("page")) {
      dest.searchParams.set("page", searchParams.get("page") ?? "1");
    }
    return NextResponse.redirect(dest, 308);
  }

  if (pathSegments[0] === "dentists" && pathSegments.length >= 2) {
    const stateSegment = pathSegments[1];
    if (stateSegment === "state" || /^[a-z0-9-]+-\d{10}$/i.test(stateSegment)) {
      return NextResponse.next();
    }

    const internalStatePath = stateListingPathForDentistsSegment(stateSegment);
    if (!internalStatePath) {
      return NextResponse.next();
    }
    const canonicalStateSlug = internalStatePath.split("/").at(-1) ?? "";

    if (pathSegments.length === 2) {
      if (hasCityQuery && cityQuery) {
        const citySlug = slugify(cityQuery);
        const dest = new URL(`/dentists/${canonicalStateSlug}/${citySlug}`, request.url);
        if (searchParams.has("page")) dest.searchParams.set("page", searchParams.get("page") ?? "1");
        return NextResponse.redirect(dest, 308);
      }

      const internalUrl = url.clone();
      internalUrl.pathname = internalStatePath;
      return NextResponse.rewrite(internalUrl);
    }

    if (pathSegments.length === 3) {
      const citySegment = pathSegments[2];
      const canonicalCitySlug = slugify(citySegment);
      if (stateSegment !== canonicalStateSlug || citySegment !== canonicalCitySlug) {
        const dest = new URL(`/dentists/${canonicalStateSlug}/${canonicalCitySlug}`, request.url);
        if (searchParams.has("page")) dest.searchParams.set("page", searchParams.get("page") ?? "1");
        return NextResponse.redirect(dest, 308);
      }
      const internalUrl = url.clone();
      internalUrl.pathname = `/dentists/state/${canonicalStateSlug}/${canonicalCitySlug}`;
      return NextResponse.rewrite(internalUrl);
    }

    // WP-4: specialty x city pages (/dentists/[state]/[city]/[specialty])
    // follow the same canonicalisation as the city pages — non-canonical
    // segments 308 to the canonical path, canonical paths rewrite to the
    // internal state route. Whether the combination itself exists (known
    // specialty, canonical city, launch metro, depth gate) is the page's
    // decision, not the proxy's.
    if (pathSegments.length === 4) {
      const citySegment = pathSegments[2];
      const specialtySegment = pathSegments[3];
      const canonicalCitySlug = slugify(citySegment);
      const canonicalSpecialtySlug = slugify(specialtySegment);
      if (
        stateSegment !== canonicalStateSlug ||
        citySegment !== canonicalCitySlug ||
        specialtySegment !== canonicalSpecialtySlug
      ) {
        const dest = new URL(
          `/dentists/${canonicalStateSlug}/${canonicalCitySlug}/${canonicalSpecialtySlug}`,
          request.url
        );
        if (searchParams.has("page")) dest.searchParams.set("page", searchParams.get("page") ?? "1");
        return NextResponse.redirect(dest, 308);
      }
      const internalUrl = url.clone();
      internalUrl.pathname = `/dentists/state/${canonicalStateSlug}/${canonicalCitySlug}/${canonicalSpecialtySlug}`;
      return NextResponse.rewrite(internalUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dentists", "/dentists/:path*"],
};
