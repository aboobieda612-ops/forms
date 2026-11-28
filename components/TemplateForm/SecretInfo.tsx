import { TravelHistory, User } from '@/types/user.types';
import React from 'react'
import HeaderSection from './HeaderSection';
import TableInfo from './TableInfo';
import { getDateDiff, getDateFormatted } from '@/lib/dateFormat';
import DataField from './DataField';

export default function SecretInfo({ userInfo }: { userInfo: User | null }) {
    const travelHistories = userInfo?.travelHistories ?? [];
    const governmentJob = userInfo?.governmentJobs;
    const militaryService = userInfo?.militaryServices;
    const detention = userInfo?.detentions;
    const governmentJobDuration = formatSpan(governmentJob?.governmentJobStartDate, governmentJob?.governmentJobEndDate);
    return (
        <div className='text-xs print:break-before-page my-4'>
            <HeaderSection title='المعلومات الأمنية' />
            <TableInfo
                number='14'
                title='ماهي الأماكن التي سافرت إليها؟'
                headers={['مكان السفر', 'سبب السفر', 'في أي عام', 'المدة']}
                data={travelHistories.map((travelHistory: TravelHistory) => ({
                    id: travelHistory.id,
                    destination: travelHistory.destination,
                    travelPurpose: travelHistory.travelPurpose,
                    travelYear: travelHistory.travelYear,
                    travelDuration: `${travelHistory.travelDuration} أيام`,
                }))} />
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>10-</div>
                <DataField label='هل عملت بوظيفة حكومية؟' value={governmentJob ? 'نعم' : 'لا'} />
                <DataField label='مدة العمل' value={governmentJobDuration} />
                <DataField label='طبيعة العمل' value={governmentJob?.governmentJobNature ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <DataField label='تاريخ ترك الوظيفة' value={getDateFormatted(governmentJob?.governmentJobEndDate ?? "")} />
                <DataField label='سبب ترك الوظيفة' value={governmentJob?.governmentJobEndReason ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>16-</div>
                <DataField label='هل سبق لك أداء الخدمة العسكرية؟' value={militaryService ? 'نعم' : 'لا'} />
                <DataField label='تطوع/إلزامي' value={militaryService?.serviceType === "Volunteer" ? 'تطوعي' : militaryService ? 'إلزامي' : ''} />
                <DataField label='كم المدة' value={militaryService?.serviceDuration ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <DataField label='مكان الخدمة' value={militaryService?.serviceLocation ?? ""} />
                <DataField label='الأختصاص' value={militaryService?.serviceSpecialization ?? ""} />
                <DataField label='الرتبة' value={militaryService?.serviceRank ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <DataField label='الانتقال ضمن الخدمة' value={militaryService?.serviceTransfers ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <DataField label='نهاية الخدمة' value={militaryService?.serviceEndType === 'Discharge' ? 'تسريح' : militaryService?.serviceEndType === 'Defection' ? 'انشقاق' : ''} />
                <DataField label='تاريخ نهاية الخدمة' value={getDateFormatted(militaryService?.serviceEndDate ?? "")} />
            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>17-</div>
                <DataField label='هل تم توقيفك بأحد السجون؟' value={detention ? 'نعم' : 'لا'} />
                <DataField label='ما هو سبب توقيفك' value={detention?.detentionReason ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <DataField label='مدة التوقيف' value={detention?.detentionDuration ?? ""} />
                <DataField label='مكان التوقيف' value={detention?.detentionLocation ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>18-</div>
                <DataField label='ما هي طريقة التواصل معك؟' value={userInfo?.contactMethod ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>19-</div>
                <div className='flex justify-between items-center min-w-24 flex-1 gap-1'>
                    <span className='font-semibold'>من أقربائك يمكن التواصل معه في حال غيابك؟</span>
                </div>
            </div>
            <div className='flex gap-2 my-4 w-2/3'>
                <DataField label='الاسم' value={userInfo?.nameEmergencyContact ?? ""} />
                <DataField label='صلة القرابة' value={userInfo?.relationshipEmergencyContact ?? ""} />
                <DataField label='رقم التواصل' value={userInfo?.phoneNumberEmergencyContact ?? ""} />
            </div>
            <div className='flex gap-2 my-4 flex-col break-before-page'>
                <div className='flex justify-between items-center flex-1 gap-1 text-lg'>
                    <span className='font-semibold'>السيرة الذاتية من بداية الثورة حتى تاريخ تحرير الاستمارة:</span>
                </div>
                <div className='underline flex-1 -mt-1 min-h-[35dvh]'>
                    {userInfo?.biograpghyFromBeginRevolutionToEnd}
                </div>
            </div>
            <div className='flex gap-2 my-4 min-h-[35dvh]'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>سبب الحاجة للاستثناء بالتفصيل:</div>
            </div>
        </div>
    )
}

function formatSpan(from?: string | null, to?: string | null) {
    if (!from) return "";
    const diff = getDateDiff(from, to ?? new Date().toISOString());
    if (!diff) return "";
    const parts = [];
    if (diff.years) parts.push(`${diff.years} سنة`);
    if (diff.months) parts.push(`${diff.months} شهر`);
    if (!parts.length) parts.push(`${diff.days} يوم`);
    return parts.join(" و ");
}
