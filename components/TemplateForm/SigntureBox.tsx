import React from 'react'

export default function SigntureBox() {
  return (
    <div className='flex flex-col gap-4 border-4 py-4 px-6 rounded-3xl w-64 ms-auto print:mt-auto print:break-inside-avoid'>
        <div className='flex justify-between items-center min-w-24 flex-1 gap-8 flex-col '>
            <span className='font-semibold'>الاسم الثلاثي:</span>
            <span className='border-b-2 border-dotted flex-1 -mt-1 w-full'>

            </span>
        </div>
        <div className='flex justify-between items-center min-w-24 flex-1 gap-8 flex-col '>
            <span className='font-semibold'>التوقيع:</span>
            <span className='border-b-2 border-dotted flex-1 -mt-1 w-full'>

            </span>
        </div>
    </div>
  )
}
