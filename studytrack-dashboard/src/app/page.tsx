"use client"

import axios from "axios"
import Link from "next/link"
import { useEffect, useState } from "react"
import { API_BASE_URL, extractErrorMessages, getAuthHeaders } from "@/lib/api"
import type { University } from "@/types/university"

export default function Home() {
    const [universities, setUniversities] = useState<University[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errors, setErrors] = useState<string[]>([])
    const [isUnauthorized, setIsUnauthorized] = useState<boolean>(false)

    useEffect(() => {
        async function loadSummary() {
            try {
                const response = await axios.get<{ data: University[] }>(
                    `${API_BASE_URL}/universities?page=1&limit=100`,
                    getAuthHeaders(),
                )
                setUniversities(response.data.data)
            } catch (error) {
                if (axios.isAxiosError(error) && error.response?.status === 401) {
                    setIsUnauthorized(true)
                }
                setErrors(extractErrorMessages(error))
            } finally {
                setLoading(false)
            }
        }

        loadSummary()
    }, [])

    const totalUniversities = universities.length
    const activeUniversities = universities.filter((u) => u.isActive).length
    const totalCountries = new Set(universities.map((u) => u.country)).size

    return (
        <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-brand dark:text-white mb-2">
                StudyTrack BD Dashboard
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                Manage partner universities and study abroad programs in one place.
            </p>
            {
                loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="border border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 p-4 rounded-md h-20 animate-pulse"></div>
                        <div className="border border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 p-4 rounded-md h-20 animate-pulse"></div>
                        <div className="border border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 p-4 rounded-md h-20 animate-pulse"></div>
                    </div>
                ) : errors.length > 0 ? (
                    <div className="border border-red-600 bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300 p-4 rounded-md text-sm">
                        {
                            errors.map((err, index) => (
                                <p key={index}>{err}</p>
                            ))
                        }
                        {
                            isUnauthorized ? (
                                <p className="mt-2">
                                    <Link
                                        href="/login"
                                        className="underline text-black dark:text-white hover:opacity-70 transition-opacity"
                                    >
                                        Go to Login
                                    </Link>
                                </p>
                            ) : null
                        }
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-4 rounded-md">
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                Total Universities
                            </p>
                            <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                                {totalUniversities}
                            </p>
                        </div>
                        <div className="border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-4 rounded-md">
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                Active Universities
                            </p>
                            <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                                {activeUniversities}
                            </p>
                        </div>
                        <div className="border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-4 rounded-md">
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                Total Countries
                            </p>
                            <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                                {totalCountries}
                            </p>
                        </div>
                    </div>
                )
            }
        </div>
    )
}
