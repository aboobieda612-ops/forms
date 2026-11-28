import React from 'react'

export default function TitleSection({ title }: { title: string }) {
    return (
        <h1 className='text-sm font-bold'>
            <span className='pe-3'>-</span>
            {title}
        </h1>
    )
}
