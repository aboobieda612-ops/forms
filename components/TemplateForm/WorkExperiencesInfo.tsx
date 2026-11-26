import { WorkExperience } from '@/types/user.types';
import React from 'react'
import HeaderSection from './HeaderSection';
import TableInfo from './TableInfo';
import { getDateFormatted } from '@/lib/dateFormat';

export default function WorkExperiencesInfo({ workExperiences }: { workExperiences: WorkExperience[] }) {
    return (
        <div className='text-xs'>
            <HeaderSection title='أرشيف الأعمال السابقة' />
            <TableInfo
                number='13'
                title='في حال المشاركة بعمل ثوري من قبل اذكره وفق الجدول التالي (من الأقدم إلى الأحدث):'
                headers={['مسمى العمل', 'الجهة', 'المسؤول المباشر', "تاريخ بدء العمل", "تاريخ نهاية العمل", "ملاحظة"]}
                data={workExperiences.map((workExperience) => ({
                    id: workExperience.id,
                    jobTitle: workExperience.jobTitle,
                    organization: workExperience.organization,
                    directSupervisor: workExperience.directSupervisor,
                    startDate: getDateFormatted(workExperience.startDate ?? ""),
                    endDate: getDateFormatted(workExperience.endDate ?? ""),
                    notes: workExperience.notes,
                }))} />
        </div>
    )
}
