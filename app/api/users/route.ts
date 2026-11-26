// app/api/record/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { biographySelect, toBiographyUser } from "@/lib/userSelect";
import { userSchema } from "@/types/user.types";
import { ZodError } from "zod";

function forCreate<T extends { id: number; userId: number }>(row: T) {
  const data = { ...row } as Record<string, unknown>;
  delete data.id;
  delete data.userId;
  delete data.createdAt;
  delete data.updatedAt;
  return data as Omit<T, "id" | "userId" | "createdAt" | "updatedAt">;
}

export const GET = async () => {  
  try {
    const users = await prisma.user.findMany({ select: biographySelect });
    return NextResponse.json({
      success: true,
      message: "Users fetched successfully",
      data: users.map(toBiographyUser),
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
      id: _id,
      createdAt: _createdAt,
      recommendations,
      works,
      academicCertificates,
      workExperiences,
      courses,
      travelHistories,
      governmentJobs,
      militaryServices,
      detentions,
      medias,
      ...userData
    } = userSchema.parse(rawData);

    const user = await prisma.user.create({
      data: {
        ...userData,
        ...(recommendations && { recommendations: { create: forCreate(recommendations) } }),
        ...(works?.length && { works: { create: works.map(forCreate) } }),
        ...(academicCertificates && { academicCertificates: { create: forCreate(academicCertificates) } }),
        ...(workExperiences?.length && { workExperiences: { create: workExperiences.map(forCreate) } }),
        ...(courses?.length && { courses: { create: courses.map(forCreate) } }),
        ...(travelHistories?.length && { travelHistories: { create: travelHistories.map(forCreate) } }),
        ...(governmentJobs && { governmentJobs: { create: forCreate(governmentJobs) } }),
        ...(militaryServices && { militaryServices: { create: forCreate(militaryServices) } }),
        ...(detentions && { detention: { create: forCreate(detentions) } }),
        ...(medias?.length && { medias: { create: medias.map(forCreate) } }),
      },
      select: biographySelect,
    });

    return NextResponse.json(
      { success: true, message: "User created successfully", data: toBiographyUser(user), timestamp: new Date().toISOString() },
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