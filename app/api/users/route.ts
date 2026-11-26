// app/api/record/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { userSchema } from "@/types/user.types";
import { ZodError } from "zod";

export const GET = async () => {  
  try {
    const users = await prisma.user.findMany({include:{
      academicCertificates:true,
      courses:true,
      emergencyContact:true,
      medias:true,
      travelHistories:true,
      workExperiences:true
    }});
    return NextResponse.json({
      success: true,
      message: "Users fetched successfully",
      data: users,
      timestamp: new Date().toISOString(),
    }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({
      success: false,
      message: "Failed to fetch users",
      timestamp: new Date().toISOString(),
    }, { status: 500 });
  }
};

export const POST = async (request: Request) => {
  try {
    const rawData = await request.json();
    const {
      emergencyContact,
      workExperiences,
      academicCertificates,
      courses,
      travelHistories,
      medias,
      ...userData
    } = userSchema.parse(rawData);

    const user = await prisma.user.create({
      data: {
        ...userData,
        ...(emergencyContact && { emergencyContact: { create: emergencyContact } }),
        ...(workExperiences?.length && { workExperiences: { create: workExperiences } }),
        ...(academicCertificates?.length && { academicCertificates: { create: academicCertificates } }),
        ...(courses?.length && { courses: { create: courses } }),
        ...(travelHistories?.length && { travelHistories: { create: travelHistories } }),
        ...(medias?.length && { medias: { create: medias } }),
      },
    });

    return NextResponse.json(
      { success: true, message: "User created successfully", data: user, timestamp: new Date().toISOString() },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { success: false, message: "Validation failed", errors: error.issues },
        { status: 400 }
      );
    }
    if (error instanceof SyntaxError) {
      return NextResponse.json({ success: false, message: "Invalid JSON" }, { status: 400 });
    }
    console.error(error);
    return NextResponse.json({ success: false, message: "Failed to create user" }, { status: 500 });
  }
};