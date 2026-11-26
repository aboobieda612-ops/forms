import { TravelHistory, User } from '@/types/user.types';
import React from 'react'
import HeaderSection from './HeaderSection';
import TableInfo from './TableInfo';
import { getDateFormatted } from '@/lib/dateFormat';
import DataField from './DataField';

export default function SecretInfo({ userInfo }: { userInfo: User | null }) {
    const travelHistories = userInfo?.travelHistories ?? [];
    return (
        <div className='text-xs'>
            <HeaderSection title='المعلومات الأمنية' />
            <TableInfo
                number='14'
                title='السفر السابق'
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
                <DataField label='هل عملت بوظيفة حكومية؟' value={userInfo?.hasGovernmentJob ? 'نعم' : 'لا'} />
                <DataField label='مدة العمل' value={userInfo?.governmentWorkDuration ?? ""} />
                <DataField label='طبيعة العمل' value={userInfo?.governmentWorkNature ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <DataField label='تاريخ ترك الوظيفة' value={getDateFormatted(userInfo?.governmentJobEndDate ?? "")} />
                <DataField label='سبب ترك الوظيفة' value={userInfo?.governmentJobEndReason ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>16-</div>
                <DataField label='هل سبق لك أداء الخدمة العسكرية؟' value={userInfo?.hasMilitaryService ? 'نعم' : 'لا'} />
                <DataField label='تطوع/إلزامي' value={userInfo?.militaryServiceType === "Volunteer" ? 'تطوعي' : 'إلزامي'} />
                <DataField label='كم المدة' value={userInfo?.militaryServiceDuration ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <DataField label='مكان الخدمة' value={userInfo?.militaryServiceLocation ?? ""} />
                <DataField label='الأختصاص' value={userInfo?.militarySpecialization ?? ""} />
                <DataField label='الرتبة' value={userInfo?.militaryRank ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <DataField label='الانتقال ضمن الخدمة' value={userInfo?.militaryTransfers ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <DataField label='نهاية الخدمة' value={userInfo?.militaryEndType === 'Discharge' ? 'تسريح' : 'انتهاء'} />
                <DataField label='تاريخ نهاية الخدمة' value={getDateFormatted(userInfo?.militaryEndDate ?? "")} />
            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>18-</div>
                <DataField label='هل تم توقيفك بأحد السجون؟' value={userInfo?.hasBeenDetained ? 'نعم' : 'لا'} />
                <DataField label='ما هو سبب توقيفك' value={userInfo?.detentionReason ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <DataField label='مدة التوقيف' value={userInfo?.detentionDuration ?? ""} />
                <DataField label='مكان التوقيف' value={userInfo?.detentionLocation ?? ""} />
            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>19-</div>
                <div className='flex justify-between items-center min-w-24 flex-1 gap-1'>
                    <span className='font-semibold'>من أقربائك يمكن التواصل معه في حال غيابك؟</span>
                </div>
            </div>
            <div className='flex gap-2 my-4 w-2/3'>
                <DataField label='الاسم' value={userInfo?.emergencyContact?.fullName ?? ""} />
                <DataField label='صلة القرابة' value={userInfo?.emergencyContact?.relationship ?? ""} />
                <DataField label='رقم التواصل' value={userInfo?.emergencyContact?.phoneNumber ?? ""} />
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
