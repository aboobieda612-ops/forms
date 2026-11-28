import React from 'react'
import TitleSection from './TitleSection'
import DataField from './DataField'
import { UserReactivation } from '@/types/user.types';
import { getDateParts } from '@/lib/dateFormat';
const initialData = {
  id: '1',
  fullName: '',
  motherName: '',
  maritalStatus: '',
  selfId: '',
  orgLevel1: '',
  orgLevel2: '',
  orgLevel3: '',
  orgLevel4: '',
  orgLevel5: '',
  orgLevel6: '',
  jobTitle: '',
  academicSpecialization: '',
  workSchedule: '',
  additionDate: '',
  job: {
    id: 0,
    title: '',
    jobNature: '',
    specialization: '',
    code: '',
    dateOfLeaving: '',
    reasonOfLeaving: '',
    reasonReactivation: '',
    dateOfReactivation: '',
    userId: 0,
    createdAt: '',
  },
} satisfies UserReactivation;

export default function BodyForm({ formData = initialData }: { formData?: UserReactivation }) {
  return (
    <div className='flex flex-col gap-4'>
      {/* Person Data */}
      <div className="flex flex-col gap-2">
        <TitleSection title={'نرفع لكم طلب إعادةالتفعيل التالي:'} />
        <div className="flex gap-2">
          <DataField label={'الاسم الثلاثي'} textSize={'xs'} weight={'font-normal'} value={formData.fullName} />
          <DataField label={'اسم الأم'} textSize={'xs'} weight={'font-normal'} value={formData.motherName} />
          <DataField label={'الحالة الأجتماعية'} textSize={'xs'} weight={'font-normal'} value={formData.maritalStatus === 'Married' ? 'متزوج' : 'غير متزوج'} />
          <DataField label={'الرقم العسكري'} textSize={'xs'} weight={'font-normal'} value={formData.selfId} />
        </div>
      </div>

      {/* End Work Data */}
      <div className="flex flex-col gap-2">
        <TitleSection title={'العامل لدينا في'} />
        <div className="grid grid-cols-2 gap-2">
          <DataField label={'السوية التنظيمية الأولى'} textSize={'xs'} weight={'font-normal'} value={formData.orgLevel1} />
          <DataField label={'السوية التنظيمية الثانية'} textSize={'xs'} weight={'font-normal'} value={formData.orgLevel2} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <DataField label={'السوية التنظيمية الثالثة'} textSize={'xs'} weight={'font-normal'} value={formData.orgLevel3} />
          <DataField label={'السوية التنظيمية الرابعة'} textSize={'xs'} weight={'font-normal'} value={formData.orgLevel4} />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <DataField label={'السوية التنظيمية الخامسة'} textSize={'xs'} weight={'font-normal'} value={formData.orgLevel5} />
          <DataField label={'السوية التنظيمية السادسة'} textSize={'xs'} weight={'font-normal'} value={formData.orgLevel6} />
        </div>
        <div className="grid grid-cols-4 gap-2">
          <DataField label={'نمط العمل'} textSize={'xs'} weight={'font-normal'} value={formData.job.jobNature ?? ''} />
          <DataField label={'التخصص'} textSize={'xs'} weight={'font-normal'} value={formData.job.specialization ?? ''} />
          <DataField label={'مسمى العمل'} textSize={'xs'} weight={'font-normal'} value={formData.job.title} />
          <DataField label={'الرمز الوظيفي'} textSize={'xs'} weight={'font-normal'} value={formData.job.code ?? ''} />
        </div>
        <div className='text-sm font-bold'>
          <span className='pe-3'>-</span>
          تاريخ التوقف عن العمل:
          {formData.job.dateOfLeaving ? getDateParts(formData.job.dateOfLeaving ?? '')?.year + '/' + getDateParts(formData.job.dateOfLeaving ?? '')?.month + '/' + getDateParts(formData.job.dateOfLeaving ?? '')?.day : ''}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <TitleSection title={'سبب التوقف عن العمل'} />
        {formData.job.reasonOfLeaving && (
          formData.job.reasonOfLeaving
        )}
      </div>
      <div className="flex flex-col gap-2">
        <TitleSection title={'سبب إعادة التفعيل'} />
        {formData.job.reasonReactivation && (
          formData.job.reasonReactivation
        )}
      </div>
      <div className='text-sm font-bold'>
        <span className='pe-3'>-</span>
        تاريخ إعادة التفعيل:
        {formData.job.dateOfReactivation ? getDateParts(formData.job.dateOfReactivation ?? '')?.year + '/' + getDateParts(formData.job.dateOfReactivation ?? '')?.month + '/' + getDateParts(formData.job.dateOfReactivation ?? '')?.day : ''}
      </div>
      {/* Signtures */}
      <div className="flex gap-4 text-center h-32">
        <div className="flex flex-col gap-1 border-2 border-black border-dashed p-2 flex-1  min-w-28 text-md font-bold">
          <h4>
            رئيس فرع القوى البشرية
          </h4>
        </div>
        <div className="flex flex-col gap-1 border-2 border-black border-dashed p-2 flex-1  min-w-28 text-md font-bold">
          <h4>
            قائد السوية الأولى
          </h4>
        </div>
        <div className="flex flex-col gap-1 border-2 border-black border-dashed p-2 flex-1  min-w-28 text-md font-bold">
          <h4>
            رأي إدارة القوى البشرية/ <br />الفرع المختص؟
          </h4>
        </div>
      </div>
    </div>
  )
}
