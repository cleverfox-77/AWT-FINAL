import { universities } from "@/data/universities"
import UniversityCard from "@/custom_components/UniversityCard"

export default function UniversitiesPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Universities</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {
                    universities.map((u) => (
                        <UniversityCard key={u.id} university={u}></UniversityCard>
                    ))
                }
            </div>
        </div>
    )
}
