import React from 'react'
import HeaderSection from './HeaderSection'
import { User } from '@/types/user.types'
import DataField from './DataField'

export default function EducationalInfo({ userInfo }: { userInfo: User | null }) {
    return (
        <div className='text-xs'>
            <HeaderSection title='الدراســـة والتحصيـل العلمـــي' />
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>9-</div>
                <DataField label='المستوى الدراسي:' value={userInfo?.educationalLevel ?? ""} />
                <DataField label='هل يوجد وثيقة؟' value={userInfo?.isDocumentEducationalExist ? 'نعم' : 'لا'} />
            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>10-</div>
                <DataField label='هل أنت متابع للدراسة الجامعية:' value={userInfo?.isUniversityStudent ? 'نعم' : 'لا'} />
                <DataField label='الكلية:' value={userInfo?.universityCollege ?? ""} />
                <DataField label='السنة الدراسية:' value={userInfo?.academicYear ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>11-</div>
                <DataField label='الشهادات العلمية (جامعات - معاهد):' value={userInfo?.academicCertificates ? 'نعم' : 'لا'} />
            </div>
            <div className='flex gap-2 my-4'>
                <DataField label='نوع الشهادة' value={userInfo?.academicCertificates?.certificateType ?? ""} />
                <DataField label='الكلية أو المعهد' value={userInfo?.academicCertificates?.institution ?? ""} />
                <DataField label='الأختصاص' value={userInfo?.academicCertificates?.specialization ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <DataField label='عام الحصول علي الشهادة' value={userInfo?.academicCertificates?.graduationYear?.toString() ?? ""} />
                <DataField label='معدل التخرج' value={`${userInfo?.academicCertificates?.graduationAverage?.toString() ?? "0.00"}%`} />
                <DataField label='وجود الوثيقة؟' value={userInfo?.academicCertificates?.hasDocument ? 'نعم' : 'لا'} />
                <DataField label='رقمها' value={userInfo?.academicCertificates?.documentNumber ?? ""} />
            </div>
        </div>
    )
}
