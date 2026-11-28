import React from 'react'

export default function DataField({ label, textSize, weight, value }: { label: string, textSize: string, weight: string, value: string }) {
    return (
        <div className="form-group flex items-center gap-1">
            <div className={`text-${textSize || "sm"} text-nowrap ${weight || "font-normal"} relative before:content-[''] before:absolute before:inset-s-0 before:top-1/2 before:-translate-y-1/2 before:w-2 before:h-2 before:rounded-full before:bg-black ps-4`}>{label}:</div>
            <div className={`w-full min-w-12 p-1 text-${textSize || "xs"} ${weight || "font-normal"}`}>
                {value}
            </div>
        </div>
    )
}
