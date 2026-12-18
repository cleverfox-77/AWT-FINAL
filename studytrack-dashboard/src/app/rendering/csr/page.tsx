"use client"

import axios from "axios"
import Link from "next/link"
import { useEffect, useState } from "react"
import { API_BASE_URL, extractErrorMessages, getAuthHeaders } from "@/lib/api"
import type { University } from "@/types/university"

export default function CSRPage() {
    const [universities, setUniversities] = useState<University[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errors, setErrors] = useState<string[]>([])
    const [isUnauthorized, setIsUnauthorized] = useState<boolean>(false)
    const [fetchedAt, setFetchedAt] = useState<string>("")

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get<{ data: University[] }>(
                    `${API_BASE_URL}/universities?page=1&limit=50`,
                    getAuthHeaders(),
                )
                setUniversities(response.data.data)
                setFetchedAt(new Date().toLocaleTimeString())
            } catch (error) {
                if (axios.isAxiosError(error) && error.response?.status === 401) {
                    setIsUnauthorized(true)
                }
                setErrors(extractErrorMessages(error))
            } finally {
                setLoading(false)
            }
        }

        loadData()
    }, [])

    return (
        <div>
            <h1 className="text-2xl font-bold text-brand dark:text-white mb-2">
                CSR: Client-Side Rendering
            </h1>
            <p className="mb-4">
                <Link
                    href="/rendering"
                    className="underline text-sm text-black dark:text-white hover:opacity-70 transition-opacity"
                >
                    Back to Rendering
                </Link>
            </p>
            {
                loading ? (
                    <p>Loading...</p>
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
                    <div>
                        <div className="border border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-900 p-3 rounded-md mb-4 text-sm">
                            <span className="font-bold">CSR Browser Fetch Time: </span>
                            <span>{fetchedAt}</span>
                        </div>
                        <ul className="space-y-2">
                            {
                                universities.map((u) => (
                                    <li
                                        key={u.id}
                                        className="border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-3 rounded-md text-sm"
                                    >
                                        {u.name}
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                )
            }
        </div>
    )
}
