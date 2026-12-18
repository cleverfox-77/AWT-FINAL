import { universities } from "@/data/universities"

export default function Home() {
    const totalUniversities = universities.length
    const activeUniversities = universities.filter((u) => u.isActive).length
    const totalCountries = new Set(universities.map((u) => u.country)).size

    return (
        <div>
            <h1 className="text-2xl font-bold mb-2">StudyTrack BD Dashboard</h1>
            <p className="text-neutral-600 mb-6">
                Manage partner universities and study abroad programs in one place.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="border border-neutral-300 p-4 rounded">
                    <p className="text-sm text-neutral-600">Total Universities</p>
                    <p className="text-2xl font-bold">{totalUniversities}</p>
                </div>
                <div className="border border-neutral-300 p-4 rounded">
                    <p className="text-sm text-neutral-600">Active Universities</p>
                    <p className="text-2xl font-bold">{activeUniversities}</p>
                </div>
                <div className="border border-neutral-300 p-4 rounded">
                    <p className="text-sm text-neutral-600">Total Countries</p>
                    <p className="text-2xl font-bold">{totalCountries}</p>
                </div>
            </div>
        </div>
    )
}
