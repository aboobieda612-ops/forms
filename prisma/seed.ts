import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg(process.env.DATABASE_URL!),
});

const nationalId = "12345678901";
const formNumber = "CNT-2026-0001";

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

const profile = {
  fullName: "أحمد محمد علي",
  familyName: "الحسن",
  motherName: "فاطمة إبراهيم",
  nationalId,
  birthDate: new Date("1990-05-15"),
  placeOfBirthday: "دمشق",
  maritalStatus: "Married" as const,
  wifeNumber: 1,
  maleChildren: 2,
  femaleChildren: 1,
  hasChronicCondition: true,
  chronicConditionDetails: "ربو خفيف",
  nameEmergencyContact: "خالد محمد علي",
  relationshipEmergencyContact: "أخ",
  phoneNumberEmergencyContact: "0999123456",
  contactMethod: "WhatsApp" as const,
  biograpghyFromBeginRevolutionToEnd: "سيرة ذاتية من بداية الثورة حتى نهايتها.",
  reasonOfException: "لا يوجد",
  formNumber,
  selfId: "SELF-1001",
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
  academicDegree: "بكالوريوس محاسبة",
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
  confirmed: true,
  confirmedAt: new Date("2026-11-28"),
  confirmedBy: "سامر الخطيب",
  needsRequested: true,
  courseNote: "حاصل على دورة معايير التقارير المالية، مع خبرة عملية في برامج المحاسبة.",
};

async function main() {
  const existing = await prisma.user.findFirst({
    where: { OR: [{ nationalId }, { formNumber }, { id: 1 }] },
    include: {
      recommendations: true,
      works: true,
      academicCertificates: true,
      workExperiences: true,
      courses: true,
      travelHistories: true,
      governmentJobs: true,
      militaryServices: true,
      detention: true,
      medias: true,
      job: true,
      extraFields: true,
      documents: true,
    },
  });

  const user = existing
    ? await prisma.user.update({
        where: { id: existing.id },
        data: {
          ...profile,
          job: existing.job ? { update: jobData } : { create: jobData },
          ...(!existing.recommendations && {
            recommendations: {
              create: {
                recommendedBy: "سامر الخطيب",
                roleRecommendedPerson: "مدير القسم",
                recommendedContactNumber: "0988123456",
              },
            },
          }),
          ...(existing.works.length === 0 && {
            works: {
              create: [
                {
                  workType: "PREVIOUS",
                  workName: "محاسب",
                  workOrganization: "شركة النور",
                  workStartDate: new Date("2012-01-01"),
                  workEndDate: new Date("2018-06-30"),
                },
                {
                  workType: "CURRENT",
                  workName: "مدير مالي",
                  workOrganization: "مؤسسة الأمل",
                  workStartDate: new Date("2018-07-01"),
                },
              ],
            },
          }),
          ...(existing.academicCertificates.length === 0 && {
            academicCertificates: {
              create: {
                academicLevel: "جامعي",
                isDocumentExist: true,
                isUniversityStudent: false,
                universityCollege: "كلية الاقتصاد",
                academicYear: "2011",
                certificateType: "بكالوريوس",
                institution: "جامعة دمشق",
                specialization: "محاسبة",
                graduationYear: 2011,
                graduationAverage: 78.5,
                hasDocument: true,
                documentNumber: "CERT-2011-0042",
              },
            },
          }),
          ...(existing.workExperiences.length === 0 && {
            workExperiences: {
              create: {
                jobTitle: "محاسب أول",
                organization: "شركة النور",
                directSupervisor: "ليلى حسن",
                startDate: new Date("2012-01-01"),
                endDate: new Date("2018-06-30"),
                notes: "إدارة الحسابات والتقارير الشهرية",
              },
            },
          }),
          ...(existing.courses.length === 0 && {
            courses: {
              create: {
                courseType: "محاسبة",
                courseLevel: "متقدم",
                courseDuration: 40,
                courseDate: new Date("2019-03-01"),
                organizingAuthority: "معهد التدريب المهني",
                hasCertificate: true,
                note: "دورة معايير التقارير المالية",
              },
            },
          }),
          ...(existing.travelHistories.length === 0 && {
            travelHistories: {
              create: {
                destination: "تركيا",
                travelPurpose: "عمل",
                travelYear: 2022,
                travelDuration: 14,
              },
            },
          }),
          ...(!existing.governmentJobs && {
            governmentJobs: {
              create: {
                governmentJobStartDate: new Date("2010-02-01"),
                governmentJobEndDate: new Date("2011-12-31"),
                governmentJobNature: "وظيفة إدارية",
                governmentJobEndReason: "استقالة",
              },
            },
          }),
          ...(!existing.militaryServices && {
            militaryServices: {
              create: {
                serviceType: "Mandatory",
                serviceDuration: "18 شهر",
                serviceLocation: "حمص",
                serviceSpecialization: "إشارة",
                serviceRank: "رقيب",
                serviceTransfers: "حمص ثم دمشق",
                serviceEndType: "Discharge",
                serviceEndDetails: "انتهاء الخدمة الإلزامية",
                serviceEndDate: new Date("2009-11-01"),
              },
            },
          }),
          ...(!existing.detention && {
            detention: {
              create: {
                detentionReason: "لا يوجد",
                detentionDuration: "0",
                detentionLocation: "لا يوجد",
              },
            },
          }),
          ...(existing.medias.length === 0 && {
            medias: {
              create: {
                url: "https://example.com/profile.jpg",
                mediaType: "profile",
              },
            },
          }),
          ...(existing.extraFields.length === 0 && {
            extraFields: {
              create: [
                { fieldName: "تاريخ البدء", fieldValue: "2025-08-01" },
                { fieldName: "تاريخ الانتهاء", fieldValue: "2027-04-15" },
              ],
            },
          }),
          ...(existing.documents.length === 0 && {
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
          }),
        },
        include: {
          recommendations: true,
          governmentJobs: true,
          militaryServices: true,
          detention: true,
        },
      })
    : await prisma.user.create({
        data: {
          ...profile,
          job: { create: jobData },
          recommendations: {
            create: {
              recommendedBy: "سامر الخطيب",
              roleRecommendedPerson: "مدير القسم",
              recommendedContactNumber: "0988123456",
            },
          },
          works: {
            create: [
              {
                workType: "PREVIOUS",
                workName: "محاسب",
                workOrganization: "شركة النور",
                workStartDate: new Date("2012-01-01"),
                workEndDate: new Date("2018-06-30"),
              },
              {
                workType: "CURRENT",
                workName: "مدير مالي",
                workOrganization: "مؤسسة الأمل",
                workStartDate: new Date("2018-07-01"),
              },
            ],
          },
          academicCertificates: {
            create: {
              academicLevel: "جامعي",
              isDocumentExist: true,
              isUniversityStudent: false,
              universityCollege: "كلية الاقتصاد",
              academicYear: "2011",
              certificateType: "بكالوريوس",
              institution: "جامعة دمشق",
              specialization: "محاسبة",
              graduationYear: 2011,
              graduationAverage: 78.5,
              hasDocument: true,
              documentNumber: "CERT-2011-0042",
            },
          },
          workExperiences: {
            create: {
              jobTitle: "محاسب أول",
              organization: "شركة النور",
              directSupervisor: "ليلى حسن",
              startDate: new Date("2012-01-01"),
              endDate: new Date("2018-06-30"),
              notes: "إدارة الحسابات والتقارير الشهرية",
            },
          },
          courses: {
            create: {
              courseType: "محاسبة",
              courseLevel: "متقدم",
              courseDuration: 40,
              courseDate: new Date("2019-03-01"),
              organizingAuthority: "معهد التدريب المهني",
              hasCertificate: true,
              note: "دورة معايير التقارير المالية",
            },
          },
          travelHistories: {
            create: {
              destination: "تركيا",
              travelPurpose: "عمل",
              travelYear: 2022,
              travelDuration: 14,
            },
          },
          governmentJobs: {
            create: {
              governmentJobStartDate: new Date("2010-02-01"),
              governmentJobEndDate: new Date("2011-12-31"),
              governmentJobNature: "وظيفة إدارية",
              governmentJobEndReason: "استقالة",
            },
          },
          militaryServices: {
            create: {
              serviceType: "Mandatory",
              serviceDuration: "18 شهر",
              serviceLocation: "حمص",
              serviceSpecialization: "إشارة",
              serviceRank: "رقيب",
              serviceTransfers: "حمص ثم دمشق",
              serviceEndType: "Discharge",
              serviceEndDetails: "انتهاء الخدمة الإلزامية",
              serviceEndDate: new Date("2009-11-01"),
            },
          },
          detention: {
            create: {
              detentionReason: "لا يوجد",
              detentionDuration: "0",
              detentionLocation: "لا يوجد",
            },
          },
          medias: {
            create: {
              url: "https://example.com/profile.jpg",
              mediaType: "profile",
            },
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
        include: {
          recommendations: true,
          governmentJobs: true,
          militaryServices: true,
          detention: true,
        },
      });

  await Promise.all([
    user.recommendations && user.recommendations.userId !== user.id
      ? prisma.recommendation.update({
          where: { id: user.recommendations.id },
          data: { userId: user.id },
        })
      : Promise.resolve(),
    user.governmentJobs && user.governmentJobs.userId !== user.id
      ? prisma.governmentJob.update({
          where: { id: user.governmentJobs.id },
          data: { userId: user.id },
        })
      : Promise.resolve(),
    user.militaryServices && user.militaryServices.userId !== user.id
      ? prisma.militaryService.update({
          where: { id: user.militaryServices.id },
          data: { userId: user.id },
        })
      : Promise.resolve(),
    user.detention && user.detention.userId !== user.id
      ? prisma.detention.update({
          where: { id: user.detention.id },
          data: { userId: user.id },
        })
      : Promise.resolve(),
  ]);

  console.log(`Test user ${user.id} (${user.fullName}) has all data`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
