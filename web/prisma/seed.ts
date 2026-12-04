import { PrismaClient } from "@prisma/client";
import { seedAdTiers } from "./seed-data";
import { SEED_CULTURE_LITERATURE } from "../src/data/culture-literature";
import { SEED_HISTORY_FACTS, SEED_HISTORY_STORIES } from "./seed-history-data";
import { SEED_VIDEOS } from "./seed-videos-data";
import { parseVideoUrl } from "../src/lib/video-url";
import { SITE_NAME } from "../src/lib/brand";
import { hashPassword } from "../src/lib/auth/password";
import { syncSources } from "./seed-sources";
import { shouldSeedTestAdmin, TEST_ADMIN_EMAIL } from "../src/lib/auth/test-account";

const prisma = new PrismaClient();


async function main() {
  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? "admin@northbiharnow.in";
  const editorEmail = process.env.SEED_EDITOR_EMAIL ?? "editor@northbiharnow.in";
  const correspondentEmail =
    process.env.SEED_CORRESPONDENT_EMAIL ?? "correspondent@northbiharnow.in";

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: "ADMIN" },
    create: {
      email: adminEmail,
      emailVerified: new Date(),
      name: `${SITE_NAME} Admin`,
      role: "ADMIN",
    },
  });

  if (shouldSeedTestAdmin()) {
    await prisma.user.upsert({
      where: { email: TEST_ADMIN_EMAIL },
      update: { role: "ADMIN", passwordHash: await hashPassword("test") },
      create: {
        email: TEST_ADMIN_EMAIL,
        emailVerified: new Date(),
        name: "Test Admin",
        role: "ADMIN",
        passwordHash: await hashPassword("test"),
      },
    });
    console.info(`Seeded development login ${TEST_ADMIN_EMAIL} / test (SEED_TEST_ADMIN=true).`);
  }

  await prisma.user.upsert({
    where: { email: editorEmail },
    update: { role: "EDITOR" },
    create: {
      email: editorEmail,
      emailVerified: new Date(),
      name: `${SITE_NAME} Editor`,
      role: "EDITOR",
    },
  });

  const correspondent = await prisma.user.upsert({
    where: { email: correspondentEmail },
    update: { role: "CORRESPONDENT" },
    create: {
      email: correspondentEmail,
      emailVerified: new Date(),
      name: "Field Correspondent",
      role: "CORRESPONDENT",
    },
  });

  await prisma.correspondentProfile.upsert({
    where: { userId: correspondent.id },
    update: {},
    create: {
      userId: correspondent.id,
      slug: `field-correspondent-muzaffarpur-${correspondent.id.slice(-4)}`,
      displayName: "Field Correspondent",
      displayNameHi: "फील्ड संवाददाता",
      district: "Muzaffarpur",
      division: "tirhut",
      bio: "Demo correspondent covering Muzaffarpur.",
      languages: ["Hindi", "English"],
      beats: ["Local", "Agriculture"],
    },
  });

  // Starter rules: first match by priority wins; correspondent reports are capped at the queue in code.
  const STARTER_RULES = [
    { name: "Hold all crime stories for an editor", priority: 10, category: "Crime", action: "QUEUE" as const },
    { name: "Auto-publish tier-1 government ≥ 0.75", priority: 20, sourceTrust: "TIER_1_GOV" as const, minScore: 0.75, action: "AUTO_PUBLISH" as const },
    { name: "Reject anything below 0.40", priority: 90, maxScore: 0.4, action: "REJECT" as const },
  ];
  for (const rule of STARTER_RULES) {
    const existing = await prisma.automationRule.findFirst({ where: { name: rule.name } });
    if (!existing) await prisma.automationRule.create({ data: rule });
  }

  await syncSources(prisma, admin.id);

  for (const tier of seedAdTiers) {
    await prisma.adTierConfig.upsert({
      where: { id: tier.id },
      update: tier,
      create: tier,
    });
  }

  const pollCount = await prisma.poll.count();
  if (pollCount === 0) {
    await prisma.poll.create({
      data: {
        question: "क्या नई रेल लाइनें उत्तर बिहार के विकास में मदद करेंगी?",
        questionEn: "Will new railway lines help development in North Bihar?",
        active: true,
        options: {
          create: [
            { label: "हाँ, बहुत मदद मिलेगी", labelEn: "Yes, a lot", votes: 0 },
            { label: "कुछ-कुछ मदद", labelEn: "Somewhat", votes: 0 },
            { label: "नहीं, असर नहीं", labelEn: "No", votes: 0 },
          ],
        },
      },
    });
  }

  const pillarCount = await prisma.culturePillar.count();
  if (pillarCount === 0) {
    await prisma.culturePillar.createMany({
      data: [
        { id: "cp1", title: "Madhubani Art", emoji: "🎨", color: "bg-amber-50 border-amber-200", excerpt: "UNESCO heritage — from village walls to global galleries.", sort: 1 },
        { id: "cp2", title: "Music", emoji: "🎵", color: "bg-purple-50 border-purple-200", excerpt: "Folk traditions of Mithila and Seemanchal.", sort: 2 },
        { id: "cp3", title: "Food", emoji: "🍽️", color: "bg-emerald-50 border-emerald-200", excerpt: "Thekua, dal-pitha, and Kosi-side winter tables.", sort: 3 },
        { id: "cp4", title: "Festival", emoji: "🎉", color: "bg-pink-50 border-pink-200", excerpt: "Chhath Puja — ghats along the Kosi and Mahananda.", sort: 4 },
      ],
    });
  }

  const factCount = await prisma.uniquenessFact.count();
  if (factCount === 0) {
    await prisma.uniquenessFact.createMany({
      data: [
        { id: "u1", title: "Makhana Capital", emoji: "🫘", fact: "90% of world's makhana comes from Darbhanga-Sitamarhi ponds.", sort: 1 },
        { id: "u2", title: "Madhubani Paintings", emoji: "🎨", fact: "GI-tagged art form — exported to 40+ countries.", sort: 2 },
        { id: "u3", title: "Shahi Litchi", emoji: "🍒", fact: "Muzaffarpur — India's largest litchi producing district.", sort: 3 },
        { id: "u4", title: "Maithili Language", emoji: "📜", fact: "Ancient literary heritage — Vidyapati to modern poets.", sort: 4 },
      ],
    });
  }

  for (const item of SEED_CULTURE_LITERATURE) {
    await prisma.cultureStory.upsert({
      where: { id: item.id },
      update: item,
      create: item,
    });
  }

  const historyPillarCount = await prisma.historyPillar.count();
  if (historyPillarCount === 0) {
    await prisma.historyPillar.createMany({
      data: [
        { id: "hp1", title: "Mithila Kingdom", emoji: "👑", color: "bg-amber-50 border-amber-200", excerpt: "Janakpur to Simraon — legends, courts, and Maithili statecraft.", sort: 1 },
        { id: "hp2", title: "Colonial Tirhut", emoji: "📜", color: "bg-stone-100 border-stone-200", excerpt: "Zamindari estates, indigo unrest, and modern districts.", sort: 2 },
        { id: "hp3", title: "Freedom Movement", emoji: "✊", color: "bg-emerald-50 border-emerald-200", excerpt: "Champaran echoes and Tirhut Congress networks.", sort: 3 },
        { id: "hp4", title: "Monuments & ASI", emoji: "🏛️", color: "bg-sky-50 border-sky-200", excerpt: "Forts, mounds, and living temples across North Bihar.", sort: 4 },
      ],
    });
  }

  const historyFactCount = await prisma.historyFact.count();
  if (historyFactCount === 0) {
    await prisma.historyFact.createMany({ data: SEED_HISTORY_FACTS });
  } else {
    for (const f of SEED_HISTORY_FACTS) {
      await prisma.historyFact.upsert({
        where: { id: f.id },
        update: f,
        create: f,
      });
    }
  }

  const historyStoryCount = await prisma.historyStory.count();
  if (historyStoryCount === 0) {
    await prisma.historyStory.createMany({ data: SEED_HISTORY_STORIES });
  } else {
    for (const s of SEED_HISTORY_STORIES) {
      await prisma.historyStory.upsert({
        where: { id: s.id },
        update: s,
        create: s,
      });
    }
  }

  for (const v of SEED_VIDEOS) {
    const parsed = parseVideoUrl(v.videoUrl);
    await prisma.video.upsert({
      where: { slug: v.slug },
      update: {
        title: v.title,
        titleHindi: v.titleHindi ?? null,
        description: v.description,
        district: v.district,
        category: v.category,
        provider: parsed.provider,
        videoUrl: v.videoUrl,
        embedId: parsed.embedId,
        thumbnailUrl: parsed.thumbnailUrl,
        durationSec: v.durationSec ?? null,
        isShort: v.isShort,
        featured: v.featured,
        sourceName: v.sourceName ?? null,
        published: true,
      },
      create: {
        slug: v.slug,
        title: v.title,
        titleHindi: v.titleHindi ?? null,
        description: v.description,
        district: v.district,
        category: v.category,
        provider: parsed.provider,
        videoUrl: v.videoUrl,
        embedId: parsed.embedId,
        thumbnailUrl: parsed.thumbnailUrl,
        durationSec: v.durationSec ?? null,
        isShort: v.isShort,
        featured: v.featured,
        sourceName: v.sourceName ?? null,
        published: true,
        publishedAt: new Date(),
      },
    });
  }

  await prisma.platformRelease.upsert({
    where: { version: "0.4.0" },
    update: {},
    create: {
      version: "0.4.0",
      description: "Three-agent news pipeline — production",
      status: "LIVE",
      deployedAt: new Date(),
    },
  });

  console.log("Production seed complete.");
  console.log("Admin:", adminEmail);
  console.log("Editor:", editorEmail);
  console.log("Correspondent:", correspondentEmail);
  console.log("Run: npm run agents:daily to fetch live news");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
