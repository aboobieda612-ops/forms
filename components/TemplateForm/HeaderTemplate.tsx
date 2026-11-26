import React from 'react'

export default function HeaderTemplate({ title }: { title: string }) {
    return (
        <h1 className='text-2xl font-bold text-center text-red-500 text-shadow-md'>{title}</h1>
    )
}
