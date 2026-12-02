import { getCultureData } from "@/lib/services/content";
import Link from "next/link";
import { StaticSectionNotice } from "@/components/ContentFeedMeta";
import { MadhubaniVisionHero } from "@/components/mithila/MadhubaniVisionHero";
import { MithilaHeritageGrid } from "@/components/mithila/MithilaHeritageGrid";
import { CultureSections } from "./CultureSections";

export const metadata = {
  title: "Culture",
};

export default async function CulturePage() {
  const { pillars, facts, stories } = await getCultureData();

  return (
    <div className="space-y-8">
      <StaticSectionNotice section="culture" />
      <Link
        href="/museum"
        className="madhubani-panel mithila-frame block p-4 transition hover:shadow-md"
      >
        <p className="text-[10px] font-bold uppercase tracking-wider text-mithila-earth dark:text-amber-200/90">
          NBN Heritage
        </p>
        <p className="mt-1 font-display text-lg font-bold text-gray-900 dark:text-stone-100">
          Digital Museum — tales, sculptures & travel trails
        </p>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          Walk curated halls from Vidyapati to Madhubani kohbar walls and the Sitamarhi–Janakpur corridor.
        </p>
        <span className="mt-2 inline-block text-sm font-semibold text-brand">
          Enter the museum →
        </span>
      </Link>
      <MadhubaniVisionHero />
      <MithilaHeritageGrid />
      <CultureSections pillars={pillars} facts={facts} stories={stories} />
    </div>
  );
}
