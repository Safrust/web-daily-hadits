import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    // Get current day of year (1-366)
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);

    // Find hadith for today
    const hadith = await prisma.hadith.findUnique({
      where: { dayOfYear },
    });

    if (!hadith) {
      return NextResponse.json({
        error: "Hadits untuk hari ini belum tersedia. Silakan tambahkan hadits melalui admin dashboard.",
      });
    }

    return NextResponse.json(hadith);
  } catch (error) {
    console.error("Error fetching daily hadith:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat mengambil hadits" },
      { status: 500 }
    );
  }
}
