const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

// Contoh data hadits untuk seed
const sampleHadiths = [
  {
    dayOfYear: 1,
    arabic:
      "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
    translation:
      "Sesungguhnya setiap amal perbuatan tergantung pada niatnya, dan sesungguhnya setiap orang akan mendapatkan apa yang ia niatkan.",
    narrator: "Umar bin Khattab",
    source: "Shahih Bukhari & Muslim",
    category: "Niat",
  },
  {
    dayOfYear: 2,
    arabic:
      "بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلاَةِ، وَإِيتَاءِ الزَّكَاةِ، وَصَوْمِ رَمَضَانَ، وَحَجِّ الْبَيْتِ",
    translation:
      "Islam dibangun di atas lima perkara: Bersaksi bahwa tidak ada tuhan selain Allah dan Muhammad adalah utusan Allah, mendirikan shalat, menunaikan zakat, berpuasa di bulan Ramadhan, dan berhaji ke Baitullah.",
    narrator: "Abdullah bin Umar",
    source: "Shahih Bukhari & Muslim",
    category: "Rukun Islam",
  },
  {
    dayOfYear: 3,
    arabic: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",
    translation:
      "Seorang Muslim adalah orang yang tidak menyakiti Muslim lainnya dengan lidah dan tangannya.",
    narrator: "Abdullah bin Amr",
    source: "Shahih Bukhari & Muslim",
    category: "Akhlak",
  },
];

async function seed() {
  try {
    console.log("Seeding database...");

    for (const hadith of sampleHadiths) {
      await prisma.hadith.upsert({
        where: { dayOfYear: hadith.dayOfYear },
        update: hadith,
        create: hadith,
      });
    }

    console.log(`✅ Seeded ${sampleHadiths.length} hadiths successfully!`);
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
