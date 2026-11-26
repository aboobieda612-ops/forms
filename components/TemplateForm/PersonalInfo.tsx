import React from 'react'
import HeaderSection from './HeaderSection'
import { User } from '@/types/user.types';
import { getDateParts } from '@/lib/dateFormat';

export default function PersonalInfo({ userInfo }: { userInfo: User | null }) {
    const profileImage = userInfo?.medias?.find((media) => media.mediaType === 'profile');
    const birthDate = getDateParts(userInfo?.birthDate);
    const previousWork = userInfo?.works?.find((work) => work.workType === 'PREVIOUS');
    const currentWork = userInfo?.works?.find((work) => work.workType === 'CURRENT');
    const previousWorkEnd = getDateParts(previousWork?.workEndDate ?? undefined);


    return (
        <div className='text-xs'>
            <div className='flex gap-4 flex-1'>
                <div className='flex flex-col gap-4 flex-1'>
                    <HeaderSection title='المعلومات الشخصية' />
                    <div className='text-xs flex flex-col gap-4'>
                        <div className='flex gap-2'>
                            <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>1-</div>
                            <div className='flex justify-between items-center w-1/2 gap-1'>
                                <span className='font-semibold'>الاسم الثلاثي:</span>
                                <span className='border-b-2 border-dotted flex-1 -mt-1'>
                                    {userInfo?.fullName}&nbsp;
                                </span>
                            </div>
                            <div className='flex justify-between items-center w-1/2 gap-1'>
                                <span className='font-semibold'>اللقب:</span>
                                <span className='border-b-2 border-dotted flex-1 -mt-1'>
                                    {userInfo?.familyName}&nbsp;
                                </span>
                            </div>
                        </div>
                        <div className='flex gap-2'>
                            <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>2-</div>
                            <div className='flex justify-between items-center w-1/2 gap-1'>
                                <span className='font-semibold'>اسم الأم ونسبتها:</span>
                                <span className='border-b-2 border-dotted flex-1 -mt-1'>
                                    {userInfo?.motherName}&nbsp;
                                </span>
                            </div>
                            <div className='flex justify-between items-center w-1/2 gap-1'>
                                <span className='font-semibold'>الرقم الوطني:</span>
                                <span className='border-b-2 border-dotted flex-1 -mt-1'>
                                    {userInfo?.nationalId}&nbsp;
                                </span>
                            </div>
                        </div>
                        <div className='flex gap-2'>
                            <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>4-</div>

                            <div className='flex justify-between items-center w-1/2 gap-1'>
                                <span className='font-semibold'>مكان وتاريخ الولادة:</span>
                                <span className='border-b-2 border-dotted flex-1 -mt-1'>
                                    {userInfo?.placeOfBirthday}
                                    {birthDate ? ` - ${birthDate.year}/${birthDate.month}/${birthDate.day}` : ""}م
                                    &nbsp;
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="profile w-28 h-34 border-2  overflow-hidden mt-6">
                    {
                        profileImage?.url && <img src={profileImage?.url} alt="profile" className='w-full h-full object-contain aspect-9/16' />
                    }
                </div>
            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>5-</div>

                <div className='flex justify-between items-center min-w-24 gap-1'>
                    <span className='font-semibold'>الوضع الاجتماعي:</span>
                    <span className='border-b-2 border-dotted flex-1 -mt-1'>
                        {userInfo?.maritalStatus === 'Married' ? 'متزوج' : 'غير متزوج'}&nbsp;
                    </span>
                </div>
                <div className='flex justify-between items-center min-w-24 gap-1'>
                    <span className='font-semibold'>عددالزوجات:</span>
                    <span className='border-b-2 border-dotted flex-1 -mt-1'>
                        {userInfo?.wifeNumber || ""}&nbsp;
                    </span>
                </div>
                <div className='flex justify-between items-center min-w-24 gap-1'>
                    <span className='font-semibold'>عدد الأبناء:</span>
                    <span className='border-b-2 border-dotted flex-1 -mt-1'>
                        {(userInfo?.maleChildren ?? 0) + (userInfo?.femaleChildren ?? 0) || ""}&nbsp;
                    </span>
                </div>
                <div className='flex justify-between items-center min-w-32 gap-1'>
                    (
                    <span className='font-semibold'>الذكور:</span>
                    <span className='border-b-2 border-dotted flex-1 -mt-1'>
                        {userInfo?.maleChildren ?? ""}&nbsp;
                    </span>
                    <span className='font-semibold'>الإناث:</span>
                    <span className='border-b-2 border-dotted flex-1 -mt-1'>
                        {userInfo?.femaleChildren ?? ""}&nbsp;
                    </span>
                    )
                </div>

            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>6-</div>

                <div className='flex justify-between items-center min-w-48 gap-1'>
                    <span className='font-semibold'>هل تعاني من إصابة أو مرض مزمن؟</span>
                    <span className='border-b-2 border-dotted flex-1 -mt-1'>
                        {userInfo?.hasChronicCondition ? 'نعم' : 'لا'}&nbsp;
                    </span>
                </div>
                <div className='flex justify-between items-center min-w-40 flex-1 gap-1'>
                    <span className='font-semibold'>ما هو؟</span>
                    <span className='border-b-2 border-dotted flex-1 -mt-1'>
                        {userInfo?.chronicConditionDetails || ""}&nbsp;
                    </span>
                </div>

            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>7-</div>

                <div className='flex justify-between items-center w-1/2 gap-1'>
                    <span className='font-semibold'>العمل السابق: </span>
                    <span className='border-b-2 border-dotted flex-1 -mt-1'>
                        {previousWork?.workName ?? ""}&nbsp;
                    </span>
                </div>
                <div className='flex justify-between items-center w-1/2  flex-1 gap-1'>
                    <span className='font-semibold'>تاريخ الانقطاع:</span>
                    <span className='border-b-2 border-dotted flex-1 -mt-1'>
                        {previousWorkEnd ? `${previousWorkEnd.year}/${previousWorkEnd.month}/${previousWorkEnd.day}` : ""}&nbsp;
                    </span>
                </div>

            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>8-</div>

                <div className='flex justify-between items-center w-1/2 gap-1'>
                    <span className='font-semibold'>العمل الحالي: </span>
                    <span className='border-b-2 border-dotted flex-1 -mt-1'>
                        {currentWork?.workName ?? ""}&nbsp;
                    </span>
                </div>
                <div className='flex justify-between items-center w-1/2  flex-1 gap-1'>
                    <span className='font-semibold'>الفرقة/الجهة:</span>
                    <span className='border-b-2 border-dotted flex-1 -mt-1'>
                        {currentWork?.workOrganization ?? ""}&nbsp;
                    </span>
                </div>

            </div>
            <div className='flex gap-2 my-4'>
                <div className='flex justify-between items-center gap-1 flex-1'>
                    <span className='font-semibold'>الشخص المزكي: </span>
                    <span className='border-b-2 border-dotted flex-1 -mt-1'>
                        {userInfo?.recommendations?.recommendedBy ?? ""}&nbsp;
                    </span>
                </div>
                <div className='flex justify-between items-center flex-1 gap-1'>
                    <span className='font-semibold'>صفته:</span>
                    <span className='border-b-2 border-dotted flex-1 -mt-1'>
                        {userInfo?.recommendations?.roleRecommendedPerson ?? ""}&nbsp;
                    </span>
                </div>
                <div className='flex justify-between items-center flex-1 gap-1'>
                    <span className='font-semibold'>رقم التواصل:</span>
                    <span className='border-b-2 border-dotted flex-1 -mt-1'>
                        {userInfo?.recommendations?.recommendedContactNumber ?? ""}&nbsp;
                    </span>
                </div>

            </div>
        </div>
    )
}
