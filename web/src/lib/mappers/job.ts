import type { Job } from "@prisma/client";
import type { JobListing } from "@/lib/types";

export function mapJob(job: Job): JobListing {
  return {
    id: job.id,
    title: job.title,
    employer: job.employer,
    district: job.district as JobListing["district"],
    type: job.type as JobListing["type"],
    salary: job.salary ?? undefined,
    deadline: job.deadline?.toISOString().slice(0, 10),
    tags: job.tags,
    tagLabel: job.tagLabel ?? undefined,
    tagColor: (job.tagColor as JobListing["tagColor"]) ?? undefined,
    verified: job.verified,
    postedAt: job.createdAt.toISOString(),
  };
}
