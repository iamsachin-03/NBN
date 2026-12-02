import { getJobsPageData } from "@/lib/services/content";
import { JobsPageClient } from "./JobsPageClient";

export const metadata = {
  title: "Jobs & Upskill",
};

export default async function JobsPage() {
  const data = await getJobsPageData();
  return (
    <JobsPageClient
      jobs={data.jobs}
      featured={data.featured}
      courses={data.courses}
    />
  );
}
