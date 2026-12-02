import Link from "next/link";
import { auth } from "@/auth";

export default async function AdminHome() {
  const session = await auth();
  const isAdmin = session?.user?.role === "ADMIN";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-mithila-earth">Admin overview</h1>
        <p className="mt-1 text-sm text-stone-600">
          Manage sources, review content, and run the site.
        </p>
      </div>

      {isAdmin && (
        <Link
          href="/admin/control"
          className="block rounded-xl border-2 border-brand bg-brand-light/30 p-6 hover:shadow-brand transition"
        >
          <h2 className="text-lg font-bold text-brand">Operations control</h2>
          <p className="mt-2 text-sm text-stone-700">
            Run agents, refresh content, toggle sample/live mode — ADMIN only
          </p>
        </Link>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/admin/review"
          className="rounded-xl border p-6 hover:border-brand hover:shadow-md transition"
        >
          <h2 className="font-bold text-lg">Review queue</h2>
          <p className="mt-2 text-sm text-stone-600">
            Agent-scored content awaiting approval
          </p>
        </Link>
        <Link
          href="/admin/content"
          className="rounded-xl border p-6 hover:border-brand hover:shadow-md transition"
        >
          <h2 className="font-bold text-lg">Live story desk</h2>
          <p className="mt-2 text-sm text-stone-600">Pin priority news, edit source links, and archive older reports</p>
        </Link>
        <Link
          href="/admin/sources"
          className="rounded-xl border p-6 hover:border-brand hover:shadow-md transition"
        >
          <h2 className="font-bold text-lg">Verified sources</h2>
          <p className="mt-2 text-sm text-stone-600">
            Govt, licensed companies, institutes, RSS feeds
          </p>
        </Link>
        <Link
          href="/admin/releases"
          className="rounded-xl border p-6 hover:border-brand hover:shadow-md transition"
        >
          <h2 className="font-bold text-lg">Releases</h2>
          <p className="mt-2 text-sm text-stone-600">
            Version gates, snapshots, rollback safety
          </p>
        </Link>
        {isAdmin && (
          <Link
            href="/admin/agents"
            className="rounded-xl border p-6 hover:border-brand hover:shadow-md transition"
          >
            <h2 className="text-lg font-bold">Legacy agents page</h2>
            <p className="mt-2 text-sm text-stone-600">
              Same controls — use Operations control instead
            </p>
          </Link>
        )}
      </div>
    </div>
  );
}
