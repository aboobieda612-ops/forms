import { prisma } from "@/lib/prisma";
import { reactivationSelect } from "@/lib/userSelect";
import { NextResponse } from "next/server";

export const GET = async (request: Request, { params }: { params: Promise<{ id: string }> }) => {
    try {
        const { id } = await params;
        const reactivationUser = await prisma.user.findUnique({
            where: { id: parseInt(id) },
            select: {
                ...reactivationSelect,
                job: true,
                workSchedule : true,
            },
        });
        return NextResponse.json({
            success: true,
            message: "تم جلب السجل",
            data: reactivationUser,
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
}