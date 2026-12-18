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
            setLoading(true)
            setErrors([])
            setIsUnauthorized(false)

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
            <h1 className="text-2xl font-bold mb-2">StudyTrack BD Dashboard</h1>
            <p className="text-neutral-600 mb-6">
                Manage partner universities and study abroad programs in one place.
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
                ) : (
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
                )
            }
        </div>
    )
}
