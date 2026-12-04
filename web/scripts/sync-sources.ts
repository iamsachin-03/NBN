/** Re-applies prisma/seed-sources.ts to the database without touching users or content: npm run sources:sync */
import { prisma } from "../src/lib/db/prisma";
import { syncSources } from "../prisma/seed-sources";

syncSources(prisma)
  .then((changes) => console.log(changes.length ? changes.join("\n") : "Sources already match the catalogue."))
  .finally(() => prisma.$disconnect());
