"use client"

import axios from "axios"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"
import UniversityCard from "@/custom_components/UniversityCard"
import { API_BASE_URL, extractErrorMessages, getAuthHeaders } from "@/lib/api"
import type { University } from "@/types/university"

function CountryUniversitiesContent() {
    const params = useParams<{ country: string }>()
    const decodedCountry = decodeURIComponent(params.country)
    const [universities, setUniversities] = useState<University[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errors, setErrors] = useState<string[]>([])
    const [isUnauthorized, setIsUnauthorized] = useState<boolean>(false)

    useEffect(() => {
        async function loadByCountry() {
            try {
                const response = await axios.get<{ data: University[] }>(
                    `${API_BASE_URL}/universities?country=${encodeURIComponent(decodedCountry)}&limit=100`,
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

        loadByCountry()
    }, [decodedCountry])

    const skeletonItems = [1, 2, 3, 4, 5, 6]

    return (
        <div>
            <h1 className="text-2xl font-bold text-brand dark:text-white mb-2">
                Country: {decodedCountry}
            </h1>
            <p className="mb-4">
                <Link
                    href="/universities"
                    className="underline text-black dark:text-white hover:opacity-70 transition-opacity"
                >
                    Back to universities
                </Link>
            </p>
            {
                loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {
                            skeletonItems.map((item) => (
                                <div
                                    key={item}
                                    className="border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 rounded-md p-4 h-44 animate-pulse"
                                ></div>
                            ))
                        }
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
                ) : universities.length === 0 ? (
                    <p className="text-neutral-600 dark:text-neutral-400">No universities yet</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {
                            universities.map((u) => (
                                <UniversityCard key={u.id} university={u}></UniversityCard>
                            ))
                        }
                    </div>
                )
            }
        </div>
    )
}

export default function CountryUniversitiesPage() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <CountryUniversitiesContent></CountryUniversitiesContent>
        </Suspense>
    )
}
