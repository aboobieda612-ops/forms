import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg(process.env.DATABASE_URL!),
});

const jobData = {
  title: "محاسب",
  code: "ACC-01",
  specialization: "محاسبة",
  jobNature: "دوام كامل",
  dateOfLeaving: new Date("2025-06-30"),
  reasonOfLeaving: "انتهاء العقد",
  reasonReactivation: "الحاجة إلى التخصص",
  dateOfReactivation: new Date("2026-11-28"),
};

async function main() {
  const existing = await prisma.user.findUnique({
    where: { id: 1 },
    include: { job: true },
  });
  if (existing) {
    await prisma.user.update({
      where: { id: existing.id },
      data: {
        selfId: existing.selfId ?? "SELF-1001",
        formNumber: existing.formNumber ?? "CNT-2026-0001",
        incomingRegistryNumber: existing.incomingRegistryNumber ?? "REG-2026-0042",
        ministry: "وزارة الدفاع",
        orgLevel1: "السوية التنظيمية الأولى",
        orgLevel2: "السوية التنظيمية الثانية",
        orgLevel3: "السوية التنظيمية الثالثة",
        orgLevel4: "السوية التنظيمية الرابعة",
        orgLevel5: "السوية التنظيمية الخامسة",
        orgLevel6: "السوية التنظيمية السادسة",
        workplace: "دمشق",
        workSchedule: "دوام كامل",
        academicSpecialization: "محاسبة",
        additionDate: new Date("2026-11-28"),
        needsRequested: true,
        job: existing.job
          ? { update: jobData }
          : { create: jobData },
      },
    });
    console.log(`Updated test user ${existing.id} (${existing.fullName})`);
    return;
  }

  await prisma.$executeRawUnsafe(
    `SELECT setval(pg_get_serial_sequence('"User"', 'id'), 1, false)`,
  );

  const user = await prisma.user.create({
    data: {
      fullName: "أحمد محمد علي",
      familyName: "الحسن",
      motherName: "فاطمة إبراهيم",
      nationalId: "12345678901",
      birthDate: new Date("1990-05-15"),
      placeOfBirthday: "دمشق",
      maritalStatus: "Married",
      wifeNumber: 1,
      maleChildren: 2,
      femaleChildren: 1,
      hasChronicCondition: false,
      nameEmergencyContact: "خالد محمد علي",
      relationshipEmergencyContact: "أخ",
      phoneNumberEmergencyContact: "0999123456",
      contactMethod: "WhatsApp",
      selfId: "SELF-1001",
      formNumber: "CNT-2026-0001",
      incomingRegistryNumber: "REG-2026-0042",
      ministry: "وزارة الدفاع",
      orgLevel1: "السوية التنظيمية الأولى",
      orgLevel2: "السوية التنظيمية الثانية",
      orgLevel3: "السوية التنظيمية الثالثة",
      orgLevel4: "السوية التنظيمية الرابعة",
      orgLevel5: "السوية التنظيمية الخامسة",
      orgLevel6: "السوية التنظيمية السادسة",
      workplace: "دمشق",
      wifesNumber: 1,
      childrenNumber: 3,
      contactNumber: "0999123456",
      academicDegree: "بكالوريوس",
      academicYear: "2011",
      academicSpecialization: "محاسبة",
      academicGraduationYear: 2011,
      salaryUsd: 450,
      workSchedule: "دوام كامل",
      originGovernorate: "دمشق",
      originCountry: "سوريا",
      residenceGovernorate: "ريف دمشق",
      currentResidence: "جرمانا",
      recruitmentBranchGovernorate: "دمشق",
      additionDate: new Date("2026-11-28"),
      confirmed: false,
      needsRequested: true,
      job: {
        create: {
          title: "محاسب",
          code: "ACC-01",
          specialization: "محاسبة",
          jobNature: "دوام كامل",
          dateOfLeaving: new Date("2025-06-30"),
          reasonOfLeaving: "انتهاء العقد",
          reasonReactivation: "الحاجة إلى التخصص",
          dateOfReactivation: new Date("2026-11-28"),
        },
      },
      works: {
        create: {
          workType: "PREVIOUS",
          workName: "محاسب",
          workOrganization: "وزارة الدفاع",
          workStartDate: new Date("2020-01-01"),
          workEndDate: new Date("2025-06-30"),
        },
      },
    },
  });

  console.log(`Created test user ${user.id} (${user.fullName})`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
