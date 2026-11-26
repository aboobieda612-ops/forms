import React from 'react'
import HeaderSection from './HeaderSection'
import { User } from '@/types/user.types'
import DataField from './DataField'

export default function EducationalInfo({ userInfo }: { userInfo: User | null }) {
    const certificate = userInfo?.academicCertificates;
    return (
        <div className='text-xs'>
            <HeaderSection title='الدراســـة والتحصيـل العلمـــي' />
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>9-</div>
                <DataField label='المستوى الدراسي:' value={certificate?.academicLevel ?? ""} />
                <DataField label='هل يوجد وثيقة؟' value={certificate?.isDocumentExist ? 'نعم' : 'لا'} />
            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>10-</div>
                <DataField label='هل أنت متابع للدراسة الجامعية:' value={certificate?.isUniversityStudent ? 'نعم' : 'لا'} />
                <DataField label='الكلية:' value={certificate?.universityCollege ?? ""} />
                <DataField label='السنة الدراسية:' value={certificate?.academicYear ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>11-</div>
                <DataField label='الشهادات العلمية (جامعات - معاهد):' value={certificate ? 'نعم' : 'لا'} />
            </div>
            <div className='flex gap-2 my-4'>
                <DataField label='نوع الشهادة' value={certificate?.certificateType ?? ""} />
                <DataField label='الكلية أو المعهد' value={certificate?.institution ?? ""} />
                <DataField label='الأختصاص' value={certificate?.specialization ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <DataField label='عام الحصول علي الشهادة' value={certificate?.graduationYear?.toString() ?? ""} />
                <DataField label='معدل التخرج' value={`${certificate?.graduationAverage?.toString() ?? "0.00"}%`} />
                <DataField label='وجود الوثيقة؟' value={certificate?.hasDocument ? 'نعم' : 'لا'} />
                <DataField label='رقمها' value={certificate?.documentNumber ?? ""} />
            </div>
        </div>
    )
}
