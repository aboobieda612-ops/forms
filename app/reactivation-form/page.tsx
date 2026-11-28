'use client'
import BodyForm from '@/components/ReactivationForm/BodyForm';
import FooterForm from '@/components/FooterForm';
import HeaderForm from '@/components/HeaderForm';
import HeaderPage from '@/components/HeaderPage';
import React, { useEffect, useState } from 'react'
import { UserReactivationResponse } from '@/types/user.types';
import { userService } from '@/features/user.services';

export default function ReactivationForm() {
  const [userReactivation, setUserReactivation] = useState<UserReactivationResponse['data']>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    userService.getUserReactivation('1').then((res) => setUserReactivation(res.data)).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className='flex flex-col justify-center p-4 gap-4 max-w-2xl w-full mx-auto print:min-h-screen print:justify-start'>
      <div className="w-full max-w-2xl px-6 pt-4 main-form">
        <HeaderPage headerImage='/logo2.png' direction={userReactivation?.orgLevel1} />
        <HeaderForm titleForm='اعادة تفعيل' subtitle='السيد مدير إدارة القوى البشرية تحية طيبة وبعد ....' />
        <BodyForm formData={userReactivation!} />
        <FooterForm additionDate={userReactivation?.additionDate} textbold={true} />
      </div>

    </div>
  )
}
