import { NextResponse } from "next/server";
import { limitByIp } from "@/lib/security/request";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { createRazorpayOrder, isRazorpayConfigured } from "@/lib/razorpay";

export async function POST(request: Request) {
  const limited = await limitByIp(request, "ad-order", 10, 3600);
  if (limited) return limited;

  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const { tierId, district } = await request.json();
  if (!tierId) {
    return NextResponse.json({ error: "tierId required" }, { status: 400 });
  }

  const tier = await prisma.adTierConfig.findUnique({ where: { id: tierId } });
  if (!tier) {
    return NextResponse.json({ error: "Invalid tier" }, { status: 400 });
  }

  const startsAt = new Date();
  const endsAt = new Date(startsAt);
  if (tier.pricePeriod === "month") {
    endsAt.setMonth(endsAt.getMonth() + 1);
  } else {
    endsAt.setDate(endsAt.getDate() + 7);
  }

  const campaign = await prisma.adCampaign.create({
    data: {
      tier: tier.id,
      district: district ? String(district) : null,
      startsAt,
      endsAt,
      amountPaid: 0,
      active: false,
    },
  });

  if (!isRazorpayConfigured()) {
    return NextResponse.json({
      demo: true,
      campaignId: campaign.id,
      amount: tier.price,
      currency: "INR",
      message: "Razorpay keys not set — configure RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET",
    });
  }

  const order = await createRazorpayOrder({
    amountInr: tier.price,
    receipt: `ad_${campaign.id}`,
  });

  await prisma.adCampaign.update({
    where: { id: campaign.id },
    data: { razorpayOrder: order.id },
  });

  return NextResponse.json({
    campaignId: campaign.id,
    orderId: order.id,
    amount: tier.price,
    currency: "INR",
    keyId: process.env.RAZORPAY_KEY_ID,
  });
}
