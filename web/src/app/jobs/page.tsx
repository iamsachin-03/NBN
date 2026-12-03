import { getJobsPageData } from "@/lib/services/content";
import { resolveDistrictFilter } from "@/lib/geo";
import { JobsPageClient } from "./JobsPageClient";

export const metadata = {
  title: "Jobs & Upskill",
};

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ division?: string; district?: string }>;
}) {
  const { division, district } = await searchParams;
  const data = await getJobsPageData(resolveDistrictFilter(division, district));
  return (
    <JobsPageClient
      jobs={data.jobs}
      featured={data.featured}
      courses={data.courses}
    />
  );
}
