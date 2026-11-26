import { getDateFormatted } from '@/lib/dateFormat';
import React from 'react'

export default function TableInfo({ number, title, headers, data }: { number: string, title?: string, headers: string[], data: any[] }) {
    return (
        <div className='text-xs'>
            <div className='flex gap-2 my-4'>
                <div className='flex flex-col gap-1 text-red-500 text-sm font-semibold'>{number}-</div>
                <p>
                    {title}
                </p>
            </div>
            <table className='border border-black text-center w-full'>
                <thead>
                    <tr>
                        {headers.map((header) => (
                            <th key={header} className='border border-black bg-[#D9D9D9] p-1'>{header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => (
                        <tr key={item.id} className='border border-black'>
                            {Object.entries(item)
                                .filter(([key]) => key !== "id")
                                .map(([key, value]) => (
                                    <td key={key} className='border border-black p-1'>
                                        {value == null ? "" : String(value)}
                                    </td>
                                ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
