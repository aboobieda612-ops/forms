import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg(process.env.DATABASE_URL!),
});

const formNumber = "CNT-2026-0001";

async function main() {
  const user = await prisma.user.findFirst({
    where: { OR: [{ id: 1 }, { nationalId: "12345678901" }, { formNumber }] },
  });

  if (!user) {
    console.log("No user found to attach contract data");
    return;
  }

  if (user.formNumber === formNumber) {
    console.log(`User ${user.id} already has contract ${formNumber}`);
    return;
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      formNumber,
      selfId: "SELF-1001",
      incomingRegistryNumber: "REG-2026-0042",
      ministry: "وزارة المالية",
      orgLevel1: "مديرية الموازنة",
      orgLevel2: "دائرة الرواتب",
      orgLevel3: "شعبة العقود",
      orgLevel4: "مكتب المتابعة",
      orgLevel5: "قسم الأرشفة",
      workplace: "دمشق - المزة",
      wifesNumber: 1,
      childrenNumber: 3,
      contactNumber: "0999123456",
      academicYear: "2020",
      academicSpecialization: "محاسبة",
      academicGraduationYear: 2020,
      academicDegree: "بكالوريوس محاسبة",
      salaryUsd: 450,
      workSchedule: "دوام كامل",
      originGovernorate: "دمشق",
      originCountry: "سوريا",
      residenceGovernorate: "ريف دمشق",
      currentResidence: "جرمانا",
      recruitmentBranchGovernorate: "دمشق",
      additionDate: new Date("2026-11-26"),
      confirmed: true,
      confirmedAt: new Date("2026-11-26"),
      confirmedBy: "سامر الخطيب",
      needsRequested: true,
      job: {
        create: { title: "محاسب" },
      },
      extraFields: {
        create: [
          { fieldName: "تاريخ البدء", fieldValue: "2025-08-01" },
          { fieldName: "تاريخ الانتهاء", fieldValue: "2027-04-15" },
        ],
      },
      documents: {
        create: [
          {
            docType: "هوية",
            originalName: "national-id.pdf",
            mimeType: "application/pdf",
            fileSize: 245760,
          },
          {
            docType: "شهادة",
            originalName: "degree.pdf",
            mimeType: "application/pdf",
            fileSize: 512000,
          },
        ],
      },
    },
  });

  console.log(`Added contract data to user ${user.id}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
