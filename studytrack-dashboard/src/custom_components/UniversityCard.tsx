"use client"

import Link from "next/link"
import Button from "./Button"
import type { University } from "@/types/university"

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
        <div
            className={`border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 rounded-md p-4 shadow-sm flex flex-col justify-between gap-3 ${
                university.isActive ? "" : "opacity-60"
            }`}
        >
            <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                    <h2 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                        {university.name}
                    </h2>
                    <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${
                            university.isActive
                                ? "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300"
                                : "bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
                        }`}
                    >
                        {university.isActive ? "Active" : "Inactive"}
                    </span>
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Country: {university.country}
                </p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    City: {university.city ?? "No city"}
                </p>
                {
                    university.website ? (
                        <p className="text-sm text-neutral-600 dark:text-neutral-400 break-all">
                            Website: {university.website}
                        </p>
                    ) : (
                        <span className="inline-block mt-1 text-xs font-medium px-2 py-0.5 rounded-full bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300">
                            No Website
                        </span>
                    )
                }
                <p className="text-sm text-neutral-800 dark:text-neutral-200 mt-2">
                    {university.description ?? "No description"}
                </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                <Link
                    href={`/universities/${university.id}`}
                    className="text-sm underline text-black dark:text-white hover:opacity-70 transition-opacity mr-auto"
                >
                    View details
                </Link>
                {
                    onToggleActive ? (
                        <Button
                            variant="secondary"
                            onClick={() => onToggleActive(university)}
                        >
                            Toggle Active
                        </Button>
                    ) : null
                }
                {
                    onDelete ? (
                        <Button
                            variant="danger"
                            onClick={() => onDelete(university.id)}
                        >
                            Delete
                        </Button>
                    ) : null
                }
            </div>
        </div>
    )
}
