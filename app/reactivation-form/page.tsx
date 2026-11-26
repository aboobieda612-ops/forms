import BodyForm from '@/components/BodyForm';
import FooterForm from '@/components/FooterForm';
import HeaderForm from '@/components/HeaderForm';
import HeaderPage from '@/components/HeaderPage';
import React from 'react'

export default function ReactivationForm() {
  const userContract = {
    orgLevel1: 'دمشق',
    additionDate: '2026-01-01',
  }
  return (
    <div className='flex flex-col justify-center p-4 gap-4 max-w-2xl w-full mx-auto print:min-h-screen print:justify-start'>
      <div className="w-full max-w-2xl px-6 pt-4 main-form">
        <HeaderPage headerImage='/logo2.png' direction={userContract?.orgLevel1} />
        <HeaderForm titleForm='اعادة تفعيل' subtitle='السيد مدير إدارة القوى البشرية تحية طيبة وبعد ....' />
        {/* <BodyForm formData={userContract} /> */}
        <FooterForm additionDate={userContract?.additionDate} />
      </div>

    </div>
  )
}
