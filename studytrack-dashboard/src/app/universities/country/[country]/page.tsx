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
            setLoading(true)
            setErrors([])
            setIsUnauthorized(false)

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

    return (
        <div>
            <h1 className="text-2xl font-bold mb-2">Country: {decodedCountry}</h1>
            <p className="mb-4">
                <Link href="/universities" className="underline text-black">
                    Back to universities
                </Link>
            </p>
            {
                loading ? (
                    <p>Loading...</p>
                ) : errors.length > 0 ? (
                    <div className="border border-red-600 text-red-700 p-4 rounded">
                        {
                            errors.map((err, index) => (
                                <p key={index}>{err}</p>
                            ))
                        }
                        {
                            isUnauthorized ? (
                                <p className="mt-2">
                                    <Link href="/login" className="underline text-black">
                                        Go to Login
                                    </Link>
                                </p>
                            ) : null
                        }
                    </div>
                ) : universities.length === 0 ? (
                    <p>No universities yet</p>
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
