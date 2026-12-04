import Link from "next/link";
import { getCultureData } from "@/lib/services/content";
import { CultureAtlas } from "@/components/culture/CultureAtlas";
import { CultureLiteratureSection } from "./CultureLiteratureSection";

export const metadata = {
  title: "Culture — Sanskriti Atlas of North Bihar",
  description: "Mithila, Tirhut–Vajji, Bhojpur–Champaran, Kosi–Seemanchal and Anga: scroll stories, folk art, festivals, food and folk music of North Bihar.",
};

function monthInIndia(): number {
  return Number(new Intl.DateTimeFormat("en-IN", { month: "numeric", timeZone: "Asia/Kolkata" }).format(new Date()));
}

export default async function CulturePage() {
  const { stories } = await getCultureData();

  return (
    <div className="space-y-14">
      <CultureAtlas month={monthInIndia()} />
      {stories.length > 0 && <CultureLiteratureSection stories={stories} />}
      <Link href="/museum" className="madhubani-panel mithila-frame block p-4 font-semibold text-brand transition hover:shadow-md">
        Digital Museum — Vidyapati, kohbar walls & the Sitamarhi–Janakpur trail →
      </Link>
    </div>
  );
}
