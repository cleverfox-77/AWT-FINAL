import Link from "next/link"
import type { University } from "@/types/university"
import styles from "./UniversityCard.module.css"

type universityCardProp = {
    university: University,
    onToggleActive?: (university: University) => void,
    onDelete?: (id: string) => void,
}

export default function UniversityCard({
    university,
    onToggleActive,
    onDelete,
}: universityCardProp) {
    return (
        <div className={styles.card}>
            <h2 className={styles.title}>{university.name}</h2>
            <p className={styles.meta}>Country: {university.country}</p>
            <p className={styles.meta}>City: {university.city ?? "No city"}</p>
            <p className={styles.meta}>Website: {university.website ?? "No website"}</p>
            <p className={styles.description}>{university.description ?? "No description"}</p>
            <p className={styles.status}>{university.isActive ? "Active" : "Inactive"}</p>
            <div className="flex flex-wrap items-center gap-2 mt-3">
                <Link href={`/universities/${university.id}`} className={styles.link}>
                    View details
                </Link>
                {
                    onToggleActive ? (
                        <button
                            type="button"
                            onClick={() => onToggleActive(university)}
                            className="border border-black px-2 py-1 rounded text-xs text-black"
                        >
                            Toggle Active
                        </button>
                    ) : null
                }
                {
                    onDelete ? (
                        <button
                            type="button"
                            onClick={() => onDelete(university.id)}
                            className="border border-red-600 px-2 py-1 rounded text-xs text-red-700"
                        >
                            Delete
                        </button>
                    ) : null
                }
            </div>
        </div>
    )
}
