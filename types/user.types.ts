import { z } from "zod";
import { ApiResponse } from "./api.types";

export const maritalStatusSchema = z.enum(["Married", "Single"]);
export const militaryServiceTypeSchema = z.enum(["Volunteer", "Mandatory"]);
export const militaryEndTypeSchema = z.enum(["Defection", "Discharge"]);
export const contactMethodSchema = z.enum(["Phone", "Telegram", "WhatsApp"]);

const dateTimeSchema = z.iso.datetime();
const nullableString = z.string().nullable();
const nullableDateTime = dateTimeSchema.nullable();

export const userDocumentSchema = z.object({
    id: z.string(),
    docType: z.string(),
    originalName: z.string(),
    mimeType: z.string(),
    fileSize: z.number(),
    uploadedAt: dateTimeSchema,
});

export const academicCertificateSchema = z.object({
    id: z.number().int(),
    certificateType: z.string(),
    institution: z.string(),
    specialization: z.string(),
    graduationYear: z.number().int(),
    graduationAverage: z.number().nullable(),
    hasDocument: z.boolean(),
    documentNumber: nullableString,
    userId: z.number().int(),
});

export const courseSchema = z.object({
    id: z.number().int(),
    courseName: z.string(),
    courseType: z.string(),
    courseLevel: z.string(),
    courseDuration: z.number().int(),
    courseDate: dateTimeSchema,
    organizingAuthority: z.string(),
    hasCertificate: z.boolean(),
    certificateNumber: nullableString,
    note: nullableString,
    userId: z.number().int(),
    createdAt: dateTimeSchema,
});

export const workExperienceSchema = z.object({
    id: z.number().int(),
    jobTitle: z.string(),
    organization: z.string(),
    directSupervisor: z.string(),
    startDate: dateTimeSchema,
    endDate: nullableDateTime,
    notes: nullableString,
    userId: z.number().int(),
    createdAt: dateTimeSchema,
});

export const travelHistorySchema = z.object({
    id: z.number().int(),
    destination: z.string(),
    travelPurpose: z.string(),
    travelYear: z.number().int(),
    travelDuration: z.number().int(),
    userId: z.number().int(),
    createdAt: dateTimeSchema,
});

export const emergencyContactSchema = z.object({
    id: z.number().int(),
    fullName: z.string(),
    relationship: z.string(),
    phoneNumber: z.string(),
    userId: z.number().int(),
    createdAt: dateTimeSchema,
});

export const mediaSchema = z.object({
    id: z.number().int(),
    url: z.string(),
    mediaType: z.string(),
    userId: z.number().int(),
    createdAt: dateTimeSchema,
    updatedAt: dateTimeSchema,
});

export const userSchema = z.object({
    id: z.number().int(),
    fullName: z.string(),
    familyName: z.string(),
    motherName: z.string(),
    nationalId: z.string(),
    birthDate: dateTimeSchema,
    placeOfBirthday: z.string(),
    maritalStatus: maritalStatusSchema,
    wifeNumber: z.number().int(),
    maleChildren: z.number().int(),
    femaleChildren: z.number().int(),
    hasChronicCondition: z.boolean(),
    chronicConditionDetails: nullableString,
    previousWork: nullableString,
    dateInterruption: nullableDateTime,
    currentWork: nullableString,
    orgLevel1: nullableString,
    recommendedBy: z.string(),
    roleRecommendedPerson: z.string(),
    recommendedContactNumber: z.string(),
    educationalLevel: z.string(),
    isDocumentEducationalExist: z.boolean(),
    isUniversityStudent: z.boolean(),
    universityCollege: nullableString,
    academicYear: nullableString,
    hasGovernmentJob: z.boolean(),
    governmentWorkDuration: nullableString,
    governmentWorkNature: nullableString,
    governmentJobEndDate: nullableDateTime,
    governmentJobEndReason: nullableString,
    hasMilitaryService: z.boolean(),
    militaryServiceType: militaryServiceTypeSchema.nullable(),
    militaryServiceDuration: nullableString,
    militaryServiceLocation: nullableString,
    militarySpecialization: nullableString,
    militaryRank: nullableString,
    militaryTransfers: nullableString,
    militaryEndType: militaryEndTypeSchema.nullable(),
    militaryEndDetails: nullableString,
    militaryEndDate: nullableDateTime,
    hasBeenDetained: z.boolean(),
    detentionReason: nullableString,
    detentionDuration: nullableString,
    detentionLocation: nullableString,
    contactMethod: contactMethodSchema.nullable(),
    biograpghyFromBeginRevolutionToEnd: nullableString,
    reasonOfException: nullableString,
    createdAt: dateTimeSchema,
    academicCertificates: academicCertificateSchema.optional(),
    courses: z.array(courseSchema).optional(),
    workExperiences: z.array(workExperienceSchema).optional(),
    travelHistories: z.array(travelHistorySchema).optional(),
    emergencyContact: emergencyContactSchema.nullable().optional(),
    medias: z.array(mediaSchema).optional(),
});

export type MaritalStatus = z.infer<typeof maritalStatusSchema>;
export type MilitaryServiceType = z.infer<typeof militaryServiceTypeSchema>;
export type MilitaryEndType = z.infer<typeof militaryEndTypeSchema>;
export type ContactMethod = z.infer<typeof contactMethodSchema>;
export type UserDocument = z.infer<typeof userDocumentSchema>;
export type AcademicCertificate = z.infer<typeof academicCertificateSchema>;
export type Course = z.infer<typeof courseSchema>;
export type WorkExperience = z.infer<typeof workExperienceSchema>;
export type TravelHistory = z.infer<typeof travelHistorySchema>;
export type EmergencyContact = z.infer<typeof emergencyContactSchema>;
export type Media = z.infer<typeof mediaSchema>;
export type User = z.infer<typeof userSchema>;

export type UserResponse = ApiResponse<User>;
export type UsersResponse = ApiResponse<User[]>;
