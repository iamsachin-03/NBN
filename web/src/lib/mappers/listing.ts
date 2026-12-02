import type { Listing } from "@prisma/client";
import type { MarketplaceListing } from "@/lib/types";

export function mapListing(item: Listing): MarketplaceListing {
  return {
    id: item.id,
    title: item.title,
    category: item.category as MarketplaceListing["category"],
    price: item.price,
    district: item.district as MarketplaceListing["district"],
    seller: item.seller ?? undefined,
    imageEmoji: item.imageEmoji,
    postedAt: item.createdAt.toISOString(),
  };
}
