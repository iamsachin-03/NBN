import { getAdTiers } from "@/lib/services/content";
import { AdvertisePageClient } from "./AdvertisePageClient";

export const metadata = {
  title: "Advertise",
};

export default async function AdvertisePage() {
  const { tiers } = await getAdTiers();
  return <AdvertisePageClient tiers={tiers} />;
}
