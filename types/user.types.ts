import { z } from "zod";
import { ApiResponse } from "./api.types";

export const maritalStatusSchema = z.enum(["Married", "Single"]);
export const militaryServiceTypeSchema = z.enum(["Volunteer", "Mandatory"]);
export const militaryEndTypeSchema = z.enum(["Defection", "Discharge"]);
export const contactMethodSchema = z.enum(["Phone", "Telegram", "WhatsApp"]);
export const workTypeSchema = z.enum(["PREVIOUS", "CURRENT"]);

const dateTimeSchema = z.iso.datetime();
const nullableString = z.string().nullable();
const nullableDateTime = dateTimeSchema.nullable();

export const JobSchema = z.object({
    id: z.number().int(),
    title: z.string(),
    jobNature: nullableString,
    code: nullableString,
    specialization: nullableString,
    dateOfLeaving: nullableDateTime,
    reasonOfLeaving: nullableString,
    reasonReactivation: nullableString,
    dateOfReactivation: nullableDateTime,
    userId: z.number().int(),
    createdAt: dateTimeSchema,
});
export const workSchema = z.object({
    id: z.number().int(),
    workType: workTypeSchema,
    workName: z.string(),
    workOrganization: nullableString,
    workStartDate: nullableDateTime,
    workEndDate: nullableDateTime,
    workCode: nullableString,
    reasonOfLeaving: nullableString,
    reasonReactivation: nullableString,
    userId: z.number().int(),
    createdAt: dateTimeSchema,
});

export const academicCertificateSchema = z.object({
    id: z.number().int(),
    academicLevel: z.string(),
    isDocumentExist: z.boolean(),
    isUniversityStudent: z.boolean(),
    universityCollege: nullableString,
    academicYear: nullableString,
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
    courseType: z.string(),
    courseLevel: z.string(),
    courseDuration: z.number().int(),
    courseDate: dateTimeSchema,
    organizingAuthority: z.string(),
    hasCertificate: z.boolean(),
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

export const recommendationSchema = z.object({
    id: z.number().int(),
    recommendedBy: z.string(),
    roleRecommendedPerson: z.string(),
    recommendedContactNumber: z.string(),
    userId: z.number().int(),
    createdAt: dateTimeSchema,
});

export const militaryServiceSchema = z.object({
    id: z.number().int(),
    serviceType: militaryServiceTypeSchema,
    serviceDuration: z.string(),
    serviceLocation: z.string(),
    serviceSpecialization: nullableString,
    serviceRank: nullableString,
    serviceTransfers: nullableString,
    serviceEndType: militaryEndTypeSchema,
    serviceEndDetails: nullableString,
    serviceEndDate: dateTimeSchema,
    userId: z.number().int(),
    createdAt: dateTimeSchema,
});

export const detentionSchema = z.object({
    id: z.number().int(),
    detentionReason: z.string(),
    detentionDuration: z.string(),
    detentionLocation: z.string(),
    userId: z.number().int(),
    createdAt: dateTimeSchema,
});

export const governmentJobSchema = z.object({
    id: z.number().int(),
    governmentJobStartDate: dateTimeSchema,
    governmentJobEndDate: nullableDateTime,
    governmentJobNature: nullableString,
    governmentJobEndReason: nullableString,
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
    nameEmergencyContact: z.string(),
    relationshipEmergencyContact: z.string(),
    phoneNumberEmergencyContact: z.string(),
    contactMethod: contactMethodSchema.nullable(),
    biograpghyFromBeginRevolutionToEnd: nullableString,
    reasonOfException: nullableString,  
    courseNote: nullableString,
    createdAt: dateTimeSchema,
    recommendations: recommendationSchema.nullable().optional(),
    works: z.array(workSchema).optional(),
    academicCertificates: academicCertificateSchema.nullable().optional(),
    workExperiences: z.array(workExperienceSchema).optional(),
    courses: z.array(courseSchema).optional(),
    travelHistories: z.array(travelHistorySchema).optional(),
    governmentJobs: governmentJobSchema.nullable().optional(),
    militaryServices: militaryServiceSchema.nullable().optional(),
    detentions: detentionSchema.nullable().optional(),
    medias: z.array(mediaSchema).optional(),
});

export type MaritalStatus = z.infer<typeof maritalStatusSchema>;
export type MilitaryServiceType = z.infer<typeof militaryServiceTypeSchema>;
export type MilitaryEndType = z.infer<typeof militaryEndTypeSchema>;
export type ContactMethod = z.infer<typeof contactMethodSchema>;
export type WorkType = z.infer<typeof workTypeSchema>;
export type Work = z.infer<typeof workSchema>;
export type AcademicCertificate = z.infer<typeof academicCertificateSchema>;
export type Course = z.infer<typeof courseSchema>;
export type WorkExperience = z.infer<typeof workExperienceSchema>;
export type TravelHistory = z.infer<typeof travelHistorySchema>;
export type Recommendation = z.infer<typeof recommendationSchema>;
export type MilitaryService = z.infer<typeof militaryServiceSchema>;
export type Detention = z.infer<typeof detentionSchema>;
export type GovernmentJob = z.infer<typeof governmentJobSchema>;
export type Media = z.infer<typeof mediaSchema>;
export type User = z.infer<typeof userSchema>;

export type UserResponse = ApiResponse<User>;
export type UsersResponse = ApiResponse<User[]>;





export interface UserContractDocument {
    id: string;
    docType: string;
    originalName: string;
    mimeType: string;
    fileSize: number;
    uploadedAt: string;
}

export interface ExtraField {
    fieldName: string;
    fieldValue: string;
}

export interface UserContract {
    id: string;
    formNumber: string;
    selfId: string;
    incomingRegistryNumber: string;
    ministry: string;
    orgLevel1: string;
    fullName: string;
    motherName: string;
    orgLevel2: string;
    orgLevel3: string;
    orgLevel4: string;
    orgLevel5: string;
    jobTitle: string;
    jobTitleId: string;
    workplace: string;
    wifesNumber: number;
    childrenNumber: number;
    birthDate: string;
    nationalId: string;
    academicYear: string;
    academicDegree: string;
    academicSpecialization: string;
    academicGraduationYear: number;
    salaryUsd: number;
    workSchedule: string;
    originGovernorate: string;
    originCountry: string;
    residenceGovernorate: string;
    currentResidence: string;
    recruitmentBranchGovernorate: string;
    extraFields: ExtraField[];
    documents: UserContractDocument[];
    additionDate: string;
    createdAt: string;
    confirmed: boolean;
    confirmedAt: string | null;
    confirmedBy: string | null;
    needsRequested: boolean;
    contactNumber: string;
}



export type UserContractResponse = ApiResponse<UserContract>;
export type UsersContractResponse = ApiResponse<UserContract[]>;


export type Job = z.infer<typeof JobSchema>;
export interface UserReactivation {
    id: string;
    fullName: string;
    motherName: string;
    maritalStatus: string;
    selfId: string;
    orgLevel1: string;
    orgLevel2: string;
    orgLevel3: string;
    orgLevel4: string;
    orgLevel5: string;
    orgLevel6: string;
    jobTitle: string;
    academicSpecialization: string;
    workSchedule: string;
    additionDate: string;
    job: Job;
}

export type UserReactivationResponse = ApiResponse<UserReactivation>;
export type UsersReactivationResponse = ApiResponse<UserReactivation[]>;