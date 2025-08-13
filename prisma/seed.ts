import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with an app that links with your betting app and tells you the best time to cash out based on current results, form, statistics etc", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
