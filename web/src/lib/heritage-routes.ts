/** Imported by next.config.ts, so it must stay free of path aliases and app imports. */

export type HeritageWingId = "culture" | "history" | "museum";

export const HERITAGE_HUB_PATH = "/heritage";

export const HERITAGE_WING_PATHS: Record<HeritageWingId, string> = {
  culture: "/culture",
  history: "/history",
  museum: "/museum",
};

/** Old and alias URLs that land on a Heritage page. Wings keep their short URLs because they are already shared on WhatsApp. */
export const HERITAGE_REDIRECTS: { source: string; destination: string; permanent: boolean }[] = [
  { source: "/heritage/culture/:path*", destination: "/culture/:path*", permanent: true },
  { source: "/heritage/history/:path*", destination: "/history/:path*", permanent: true },
  { source: "/heritage/museum/:path*", destination: "/museum/:path*", permanent: true },
  { source: "/dharohar", destination: "/heritage", permanent: true },
  { source: "/sanskriti", destination: "/culture", permanent: true },
  { source: "/itihas", destination: "/history", permanent: true },
  { source: "/sangrahalaya", destination: "/museum", permanent: true },
  { source: "/digital-museum", destination: "/museum", permanent: true },
];

export function isHeritagePath(pathname: string): boolean {
  return [HERITAGE_HUB_PATH, ...Object.values(HERITAGE_WING_PATHS)].some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}

export function heritageWingOf(pathname: string): HeritageWingId | null {
  for (const [wing, p] of Object.entries(HERITAGE_WING_PATHS) as [HeritageWingId, string][]) {
    if (pathname === p || pathname.startsWith(`${p}/`)) return wing;
  }
  return null;
}
