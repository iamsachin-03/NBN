import Link from "next/link";

export const metadata = { title: "Offline", robots: { index: false } };

export default function OfflinePage() {
  return (
    <section className="mx-auto max-w-xl space-y-4 py-12 text-center">
      <p className="font-display text-3xl font-bold text-brand">इंटरनेट कनेक्शन नहीं है</p>
      <p className="text-lg font-semibold text-gray-800">You are offline</p>
      <p className="text-gray-600">
        नेटवर्क लौटते ही ताज़ा खबरें दिखेंगी। जो खबरें आपने पहले खोली थीं, वे अभी भी पढ़ी जा सकती हैं।
      </p>
      <p className="text-sm text-gray-500">
        Fresh stories load as soon as your network is back. Stories you opened before are still available to read.
      </p>
      <div className="flex justify-center gap-3 pt-2">
        <Link href="/" className="btn-brand">होम · Home</Link>
        <Link href="/news" className="rounded-lg border border-brand px-4 py-2 text-sm font-semibold text-brand">
          समाचार · News
        </Link>
      </div>
    </section>
  );
}
