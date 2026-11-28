import { Course } from '@/types/user.types';
import React from 'react'
import HeaderSection from './HeaderSection';
import { getDateFormatted } from '@/lib/dateFormat';
import TableInfo from './TableInfo';

export default function CoursesInfo({ courses, userCourseNote }: { courses: Course[], userCourseNote: string | null }) {
    return (
        <div className='text-xs'>
            <HeaderSection title='الدورات والمهارات' />
            <TableInfo
                number='12'
                title='الدورات والمهارات (إدارية, طبية, تقنية, برامج أوفس, برامج تصميم, برمجة, شبكات, أرشف وديوان..... غير ذلك)'
                headers={['نوع الدورة', 'مستوى الدورة', 'مدة الدورة', 'التاريخ', 'الجهة المنظمة', 'وجود وثيقة']}
                data={courses.map((course) => ({
                    id: course.id,
                    courseType: course.courseType,
                    courseLevel: course.courseLevel,
                    courseDuration: course.courseDuration,
                    courseDate: getDateFormatted(course.courseDate ?? ""),
                    organizingAuthority: course.organizingAuthority,
                    hasCertificate: course.hasCertificate ? 'نعم' : 'لا',
                }))} />
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 font-semibold'>ملاحظة:</div>
                <p>
                    {
                        userCourseNote
                    }
                </p>
            </div>
        </div>
    )
}
