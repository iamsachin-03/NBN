import { NextResponse } from "next/server";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { mapListing } from "@/lib/mappers/listing";
import { rateLimit } from "@/lib/rate-limit";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const district = searchParams.get("district");
  const category = searchParams.get("category");

  if (!(await isDatabaseReady())) {
    return NextResponse.json({ data: [], meta: { db: false } });
  }

  const listings = await prisma.listing.findMany({
    where: {
      published: true,
      ...(district ? { district } : {}),
      ...(category ? { category } : {}),
    },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return NextResponse.json({
    data: listings.map(mapListing),
    meta: { count: listings.length, db: true },
  });
}

export async function POST(request: Request) {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const limited = await rateLimit(`listing:${ip}`, 5, 3600);
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many listings today. Try again later." },
      { status: 429 }
    );
  }

  const body = await request.json();
  const { title, category, price, district, seller, imageEmoji } = body;

  if (!title || !category || !price || !district) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const listing = await prisma.listing.create({
    data: {
      title: String(title).slice(0, 120),
      category: String(category),
      price: String(price).slice(0, 40),
      district: String(district),
      seller: seller ? String(seller).slice(0, 80) : undefined,
      imageEmoji: imageEmoji ? String(imageEmoji).slice(0, 4) : "📦",
      published: true,
    },
  });

  return NextResponse.json({ data: mapListing(listing) }, { status: 201 });
}
