// app/api/record/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contractSelect } from "@/lib/userSelect";

export const GET = async () => {
  try {

    const contractUsers = await prisma.user.findMany({
      where: { formNumber: { not: null } },
      select: contractSelect,
    });
    return NextResponse.json({
      success: true,
      message: "تم جلب السجل",
      data: contractUsers,
      timestamp: new Date().toISOString(),
    }, { status: 200 });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: "فشل جلب السجل",
      error: error instanceof Error ? error.message : "حدث خطأ غير معروف",
      timestamp: new Date().toISOString(),
    }, { status: 500 });
  }
};