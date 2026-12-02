import { getMarketplaceData } from "@/lib/services/content";
import { MarketplacePageClient } from "./MarketplacePageClient";

export const metadata = {
  title: "Marketplace",
};

export default async function MarketplacePage() {
  const data = await getMarketplaceData();
  return <MarketplacePageClient initialListings={data.listings} />;
}
