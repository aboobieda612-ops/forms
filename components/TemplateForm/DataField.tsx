import React from 'react'

export default function DataField({ label, value }: { label: string, value: string | null }) {
    return (
        <div className='flex justify-between items-center min-w-24 flex-1 gap-1'>
            <span className='font-semibold'>{label}:</span>
            <span className='border-b-2 border-dotted flex-1 -mt-1'>
                {value ?? ""}&nbsp;
            </span>
        </div>
    )
}
