type renderInfoProp = {
    label: string,
    time?: string,
}

export default function RenderInfo({ label, time }: renderInfoProp) {
    const displayTime = time ?? new Date().toLocaleTimeString()

    return (
        <div className="border border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-900 p-3 rounded-md mb-4 text-sm">
            <span className="font-bold">{label}: </span>
            <span>{displayTime}</span>
        </div>
    )
}
