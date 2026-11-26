
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const GET = async (
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) => {
  try {
    const { id } = await params;
    console.log(id);
    if (!id) {
      return NextResponse.json({
        success: false,
        message: "User ID is required",
        timestamp: new Date().toISOString(),
      }, { status: 400 });
    }
    if (isNaN(parseInt(id))) {
      return NextResponse.json({
        success: false,
        message: "User ID is not a number",
        timestamp: new Date().toISOString(),
      }, { status: 400 });
    }
    if (parseInt(id) <= 0) {
      return NextResponse.json({
        success: false,
        message: "User ID is not a positive number",
        timestamp: new Date().toISOString(),
      }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
      include:{
        academicCertificates:true,
        courses:true,
        emergencyContact:true,
        medias:true,
        travelHistories:true,
        workExperiences:true
      }
    });
    return NextResponse.json({
      success: true,
      message: "User fetched successfully",
      data: user,
      timestamp: new Date().toISOString(),
    }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({
      success: false,
      message: "Failed to fetch user",
      timestamp: new Date().toISOString(),
    }, { status: 500 });
  }
};
