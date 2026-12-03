import { getMarketplaceData } from "@/lib/services/content";
import { resolveDistrictFilter } from "@/lib/geo";
import { MarketplacePageClient } from "./MarketplacePageClient";

export const metadata = {
  title: "Marketplace",
};

export default async function MarketplacePage({
  searchParams,
}: {
  searchParams: Promise<{ division?: string; district?: string }>;
}) {
  const { division, district } = await searchParams;
  const data = await getMarketplaceData(resolveDistrictFilter(division, district));
  return <MarketplacePageClient initialListings={data.listings} />;
}
