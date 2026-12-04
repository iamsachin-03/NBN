"use client";

import Link from "next/link";
import { useState } from "react";
import { RegionFilterBar } from "@/components/regions/RegionFilterBar";
import type { CourseListing, JobListing } from "@/lib/types";
import { StaticSectionNotice } from "@/components/ContentFeedMeta";
import { DirectoryPostedAt } from "@/components/ContentTimestamp";
import { SegmentBadge } from "@/components/SegmentBadge";
import { EmptyState } from "@/components/EmptyState";
import { useLocale } from "@/contexts/LocaleContext";

type Filter = "all" | "government" | "private" | "startup" | "course";

const TAG_STYLES = {
  green: "bg-emerald-100 text-emerald-800",
  blue: "bg-sky-100 text-sky-800",
  purple: "bg-purple-100 text-purple-800",
};

export function JobsPageClient({
  jobs,
  featured,
  courses,
}: {
  jobs: JobListing[];
  featured: JobListing | null;
  courses: CourseListing[];
}) {
  const { t, f } = useLocale();
  const [filter, setFilter] = useState<Filter>("all");

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All Jobs" },
    { id: "government", label: "Government" },
    { id: "private", label: "Private" },
    { id: "startup", label: "Startup" },
    { id: "course", label: "Upskill Courses" },
  ];

  const jobListings = jobs.filter((j) => {
    if (filter === "all") return true;
    if (filter === "government") return j.type === "government";
    if (filter === "private" || filter === "startup") return j.type === "private";
    return false;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <SegmentBadge variant="jobs" label={t.segmentBadges.jobs} />
        <h1 className="text-xl font-bold text-stone-900 dark:text-stone-100">
          NBN Jobs
        </h1>
      </div>
      <StaticSectionNotice section="jobs" />
      <RegionFilterBar />
      <div className="flex flex-wrap gap-2">
        {filters.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setFilter(opt.id)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              filter === opt.id
                ? "bg-brand text-white"
                : "border border-stone-300 text-stone-700 hover:bg-stone-50 dark:border-stone-600 dark:text-stone-200 dark:hover:bg-stone-800"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {filter !== "course" && (
        <>
          {featured && (
            <div className="rounded-xl bg-brand p-6 text-white shadow-lg">
              <p className="text-xs font-medium uppercase tracking-wider opacity-90">
                Featured Opportunity
              </p>
              <h2 className="mt-1 text-xl font-bold">{featured.title}</h2>
              {featured.salary && (
                <p className="mt-2 text-sm opacity-90">{featured.salary}</p>
              )}
              {featured.deadline && (
                <p className="text-sm opacity-80">Deadline: {featured.deadline}</p>
              )}
              <Link
                href="/services"
                className="mt-4 inline-block rounded bg-white px-5 py-2 text-sm font-bold text-brand"
              >
                Official notice & apply →
              </Link>
            </div>
          )}

          {jobListings.length === 0 ? (
            <EmptyState icon="💼" title={f.empty.noJobsTitle} body={f.empty.noJobsBody} />
          ) : (
            <ul className="space-y-3">
              {jobListings.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </ul>
          )}
        </>
      )}

      {(filter === "all" || filter === "course") && courses.length > 0 && (
        <section>
          {filter === "course" && (
            <h2 className="text-lg font-bold text-gray-900">Upskill Courses</h2>
          )}
          {filter === "all" && (
            <h2 className="mt-6 text-lg font-bold text-gray-900">Courses</h2>
          )}
          <ul className="mt-3 space-y-3">
            {courses.map((c) => (
              <li
                key={c.id}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <span className="rounded bg-purple-100 px-2 py-0.5 text-xs font-bold text-purple-800">
                  Course
                </span>
                <h3 className="mt-2 font-bold text-gray-900">{c.title}</h3>
                <p className="text-sm text-gray-600">{c.provider}</p>
                <div className="mt-2 flex justify-between text-sm">
                  <span>{c.duration} · {c.mode}</span>
                  <span className="font-bold text-brand">{c.fee}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center">
        <h3 className="font-bold text-gray-900">Post a Job or Course</h3>
        <p className="mt-2 text-sm text-gray-600">
          Reach 50,000+ job seekers across North Bihar
        </p>
        <Link
          href="/advertise"
          className="mt-4 inline-block rounded-lg bg-brand px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
        >
          Post a Listing
        </Link>
      </div>
    </div>
  );
}

function JobCard({ job }: { job: JobListing }) {
  return (
    <li className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          {job.tagLabel && (
            <span
              className={`rounded px-2 py-0.5 text-xs font-bold uppercase ${
                TAG_STYLES[job.tagColor ?? "green"]
              }`}
            >
              {job.tagLabel}
            </span>
          )}
          <h3 className="mt-2 text-lg font-bold text-gray-900">{job.title}</h3>
          <p className="text-sm text-gray-600">
            {job.employer} · {job.district}
          </p>
        </div>
        {job.salary && (
          <p className="font-bold text-brand">{job.salary}</p>
        )}
      </div>
      {job.deadline && (
        <p className="mt-2 text-xs text-gray-500">Apply by {job.deadline}</p>
      )}
      {job.postedAt && <DirectoryPostedAt postedAt={job.postedAt} />}
    </li>
  );
}
