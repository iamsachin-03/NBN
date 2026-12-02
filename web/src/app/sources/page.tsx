import { getPublicSources, getPublicSourceStats } from "@/lib/services/sources";
import { SourcesPageClient } from "./SourcesPageClient";

export const metadata = {
  title: "Source Registry",
  description:
    "Registered and monitored news sources for North Bihar Now — government portals, institutes, and verified feeds.",
};

export default async function SourcesPage() {
  const sources = await getPublicSources();
  const stats = await getPublicSourceStats(sources);

  return <SourcesPageClient sources={sources} stats={stats} />;
}
