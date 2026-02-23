import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const SAMPLE_POSTS = [
  {
    body: "I smile at work every single day. I laugh at the jokes, I hit my targets, I mentor the new starters. Then I get home and I sit in the car for 40 minutes because I can't face going inside. Nobody knows. Nobody would believe it.",
    category: "I'm high-functioning but exhausted",
    ageRange: "35-44",
    region: "North West",
  },
  {
    title: "I care for my mum full-time",
    body: "She has dementia. She doesn't know who I am most days. I love her more than anything but some mornings I wake up and feel nothing but anger. Not at her. At everything. At the life I was supposed to have. I feel guilty writing this.",
    category: "I resent the people I care for",
    ageRange: "25-34",
    region: "Wales",
  },
  {
    body: "I got through it. The thing everyone says is the hardest part. I survived. But I don't feel relieved. I feel hollow. Like the emergency is over but nobody told my body. I keep waiting to feel normal again.",
    category: "I survived, but I'm not okay",
    ageRange: "18-24",
    region: "London",
  },
  {
    title: "It's not rock bottom",
    body: "I drink every night. Not a lot. Just enough. Enough to not feel the evening. Enough to blur the edges. I'm not an alcoholic. I hold down my job. I pay my bills. But I haven't had a sober evening in 18 months and I don't know how to stop without admitting something I'm not ready to admit.",
    category: "I drink more than people realise",
    ageRange: "25-34",
    region: "South East",
  },
  {
    body: "I have friends. I have a partner. I live in a busy city. And I am so unbelievably lonely I could scream. The worst part is I don't even know what's missing. Everyone's right there. But I feel like I'm behind glass.",
    category: "Loneliness in a crowd",
    ageRange: "25-34",
    region: "London",
  },
  {
    title: "I made a decision at 19 and I can't undo it",
    body: "Every single day I think about it. I can't go back. I can't fix it. I can't even talk about it because people would say 'that was years ago, move on.' But it shaped everything after it. And I'm still living in the aftermath.",
    category: "I'm scared I ruined my life",
    ageRange: "25-34",
  },
  {
    body: "My best friend moved abroad two years ago. We still text. But I lost the only person who actually saw me. Nobody died. There's no funeral. There's no sympathy card. But I grieve that friendship every day.",
    category: "Grief nobody sees",
    ageRange: "18-24",
    region: "Scotland",
  },
  {
    title: "I haven't cried in years",
    body: "I genuinely cannot remember the last time I felt something strongly enough to cry. I know things are wrong. I know I should be affected. But it's like someone turned the volume down on everything. I function. I just don't feel.",
    category: "I feel nothing",
    ageRange: "35-44",
    region: "East Midlands",
  },
  {
    body: "Everyone around me seems to be getting help. Going to therapy. Taking medication. Talking about it openly. And I sit there thinking I don't deserve to take up that space. My problems aren't real enough. I wasn't hurt badly enough. I'm just... not enough for help.",
    category: "I don't think I deserve help",
    ageRange: "18-24",
    region: "Yorkshire and the Humber",
  },
  {
    title: "My partner thinks I'm fine",
    body: "We live together. We share a bed. They ask me how my day was and I say 'fine' and they believe me. I don't know if that makes them oblivious or if I'm just that good at hiding it. Either way, I'm drowning in the same room as them.",
    category: "I'm high-functioning but exhausted",
    ageRange: "25-34",
    region: "North East",
  },
  {
    body: "I volunteer at a food bank. I organise charity events. I'm the one people call when they need support. But I can't ask for any of it back. The moment I need something, I freeze. Like I only exist to give.",
    category: "I don't think I deserve help",
    ageRange: "45-54",
    region: "West Midlands",
  },
  {
    title: "Saturday nights",
    body: "I tell people I'm busy. I'm not busy. I just can't face another night of pretending to enjoy myself. The noise. The small talk. The performance of being okay. So I stay in and stare at the ceiling and at least that's honest.",
    category: "Loneliness in a crowd",
    ageRange: "18-24",
    region: "London",
  },
];

async function seed() {
  console.log("Seeding database...");

  // Create admin user
  const hashedPassword = await bcrypt.hash(
    process.env.ADMIN_PASSWORD || "brrworld2026",
    12
  );

  await prisma.admin.upsert({
    where: { username: process.env.ADMIN_USERNAME || "admin" },
    update: { password: hashedPassword },
    create: {
      username: process.env.ADMIN_USERNAME || "admin",
      password: hashedPassword,
    },
  });
  console.log("Admin user created");

  // Create sample posts (all approved for demo)
  for (const post of SAMPLE_POSTS) {
    await prisma.post.create({
      data: {
        title: post.title || null,
        body: post.body,
        category: post.category,
        ageRange: post.ageRange || null,
        region: post.region || null,
        contentWarning: false,
        status: "APPROVED",
      },
    });
  }
  console.log(`${SAMPLE_POSTS.length} sample posts created`);

  console.log("Seed complete");
}

seed()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
