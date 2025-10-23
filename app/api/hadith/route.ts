import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET all hadiths (admin only)
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const hadiths = await prisma.hadith.findMany({
      orderBy: { dayOfYear: "asc" },
    });

    return NextResponse.json(hadiths);
  } catch (error) {
    console.error("Error fetching hadiths:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan" },
      { status: 500 }
    );
  }
}

// POST create new hadith (admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { arabic, translation, narrator, source, category, dayOfYear } =
      await request.json();

    if (!arabic || !translation || !narrator || !source || !dayOfYear) {
      return NextResponse.json(
        { error: "Semua field harus diisi" },
        { status: 400 }
      );
    }

    const hadith = await prisma.hadith.create({
      data: {
        arabic,
        translation,
        narrator,
        source,
        category,
        dayOfYear: parseInt(dayOfYear),
      },
    });

    return NextResponse.json(hadith);
  } catch (error: any) {
    console.error("Error creating hadith:", error);
    
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "Hadits untuk hari tersebut sudah ada" },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: "Terjadi kesalahan" },
      { status: 500 }
    );
  }
}

// PUT update hadith (admin only)
export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, arabic, translation, narrator, source, category, dayOfYear } =
      await request.json();

    if (!id) {
      return NextResponse.json(
        { error: "ID hadits harus diisi" },
        { status: 400 }
      );
    }

    const hadith = await prisma.hadith.update({
      where: { id },
      data: {
        arabic,
        translation,
        narrator,
        source,
        category,
        dayOfYear: dayOfYear ? parseInt(dayOfYear) : undefined,
      },
    });

    return NextResponse.json(hadith);
  } catch (error) {
    console.error("Error updating hadith:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan" },
      { status: 500 }
    );
  }
}

// DELETE hadith (admin only)
export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "ID hadits harus diisi" },
        { status: 400 }
      );
    }

    await prisma.hadith.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Hadits berhasil dihapus" });
  } catch (error) {
    console.error("Error deleting hadith:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan" },
      { status: 500 }
    );
  }
}
