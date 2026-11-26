import React from 'react'

export default function HeaderSection({ title }: { title: string }) {
    return (
        <h2 className='text-base font-bold text-center text-[#008080] bg-[#C6CDD1] p-1 w-full max-w-md mx-auto rounded-md border-3 border-black'>
            {title}
        </h2>
    )
}
