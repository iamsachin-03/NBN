import { availableChannels } from "@/lib/alerts/senders";
import { getExperience } from "@/lib/experience-server";
import { getDistrictByName } from "@/lib/geo";
import { AlertsForm } from "./AlertsForm";

export const metadata = {
  title: "District news alerts",
  description: "Get a free morning digest of verified news from your North Bihar districts on WhatsApp or email.",
};

export default async function AlertsPage({ searchParams }: { searchParams: Promise<{ district?: string }> }) {
  const { district: fromQuery } = await searchParams;
  const { district: saved } = await getExperience();
  const initial = [fromQuery, saved].find((d): d is string => Boolean(d && getDistrictByName(d)));
  return <AlertsForm channels={availableChannels()} initialDistricts={initial ? [initial] : []} />;
}
