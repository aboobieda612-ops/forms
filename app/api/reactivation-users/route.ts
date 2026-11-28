import { prisma } from "@/lib/prisma";
import { reactivationSelect } from "@/lib/userSelect";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    try {

        const reactivationUsers = await prisma.user.findMany({
            where: { formNumber: { not: null } },
            select: {
                ...reactivationSelect,
                job: true,
                workSchedule : true,
            },
        });
        return NextResponse.json({
            success: true,
            message: "تم جلب السجل",
            data: reactivationUsers,
            timestamp: new Date().toISOString(),
        }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}