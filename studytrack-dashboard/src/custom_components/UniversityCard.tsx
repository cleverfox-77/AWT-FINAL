import Link from "next/link"
import type { University } from "@/types/university"
import styles from "./UniversityCard.module.css"

type universityCardProp = {
    university: University,
}

export default function UniversityCard({ university }: universityCardProp) {
    return (
        <div className={styles.card}>
            <h2 className={styles.title}>{university.name}</h2>
            <p className={styles.meta}>Country: {university.country}</p>
            <p className={styles.meta}>City: {university.city ?? "No city"}</p>
            <p className={styles.meta}>Website: {university.website ?? "No website"}</p>
            <p className={styles.description}>{university.description ?? "No description"}</p>
            <p className={styles.status}>{university.isActive ? "Active" : "Inactive"}</p>
            <div>
                <Link href={`/universities/${university.id}`} className={styles.link}>
                    View details
                </Link>
            </div>
        </div>
    )
}
