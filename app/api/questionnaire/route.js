import { NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";
import { PrismaClient } from "@/lib/generated/prisma";

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    const { userId, responses } = await request.json();
    const { userId: authUserId } = getAuth(request);

    if (!authUserId || authUserId !== userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Upsert questionnaire for the user
    const questionnaire = await prisma.questionnaire.upsert({
      where: {
        userId,
      },
      update: {
        responses,
        completedAt: new Date(),
      },
      create: {
        userId,
        responses,
        completedAt: new Date(),
      },
    });

    return NextResponse.json({ success: true, questionnaire }, { status: 201 });
  } catch (error) {
    console.error("Questionnaire submission error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
