'use client';
import HeaderTemplate from '@/components/TemplateForm/HeaderTemplate';
import PersonalInfo from '@/components/TemplateForm/PersonalInfo';
import { useQuery } from '@tanstack/react-query';
import React from 'react'
import { getUser } from '@/services/user.service';
import EducationalInfo from '@/components/TemplateForm/EducationalInfo';
import { UserResponse } from '@/types/user.types';
import CoursesInfo from '@/components/TemplateForm/CoursesInfo';
import WorkExperiencesInfo from '@/components/TemplateForm/WorkExperiencesInfo';
import SecretInfo from '@/components/TemplateForm/SecretInfo';
import SigntureBox from '@/components/TemplateForm/SigntureBox';



export default function TemplateForm() {
    const { data: userInfo, isPending, isError, error } = useQuery({
        queryKey: ["user", "1"],
        queryFn: () => getUser("1"),
    });
    if (isPending) return <div>Loading...</div>;
    if (isError) return <div>Error: {error.message}</div>;
    
    return (
        <div className='flex flex-col justify-center p-4 gap-4 max-w-2xl w-full mx-auto print:min-h-screen print:justify-start template-from-border'>
            <HeaderTemplate title='سيرة ذاتية' />
            <PersonalInfo userInfo={userInfo ?? null} />
            <EducationalInfo userInfo={userInfo ?? null} />
            <CoursesInfo courses={userInfo?.courses ?? []} userCourseNote={userInfo.courseNote  ?? null} />
            <WorkExperiencesInfo workExperiences={userInfo?.workExperiences ?? []} />
            <SecretInfo userInfo={userInfo ?? null} />
            <SigntureBox />
        </div>
    )
}
