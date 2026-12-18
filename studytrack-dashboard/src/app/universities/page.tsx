"use client"

import axios from "axios"
import Link from "next/link"
import { useEffect, useState } from "react"
import UniversityCard from "@/custom_components/UniversityCard"
import { API_BASE_URL, extractErrorMessages, getAuthHeaders } from "@/lib/api"
import type { University } from "@/types/university"

export default function UniversitiesPage() {
    const [universities, setUniversities] = useState<University[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errors, setErrors] = useState<string[]>([])
    const [actionErrors, setActionErrors] = useState<string[]>([])
    const [isUnauthorized, setIsUnauthorized] = useState<boolean>(false)
    const [keyword, setKeyword] = useState<string>("")

    async function fetchUniversities(searchValue: string) {
        setLoading(true)
        setErrors([])
        setIsUnauthorized(false)

        try {
            const response = await axios.get<{ data: University[] }>(
                `${API_BASE_URL}/universities?page=1&limit=100`,
                getAuthHeaders(),
            )
            const list = response.data.data
            const trimmed = searchValue.trim().toLowerCase()
            if (trimmed.length > 0) {
                setUniversities(
                    list.filter(
                        (u) =>
                            u.name.toLowerCase().includes(trimmed) ||
                            u.country.toLowerCase().includes(trimmed) ||
                            (u.city ?? "").toLowerCase().includes(trimmed),
                    ),
                )
            } else {
                setUniversities(list)
            }
        } catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 401) {
                setIsUnauthorized(true)
            }
            setErrors(extractErrorMessages(error))
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        async function loadInitial() {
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

        loadInitial()
    }, [])

    function handleSearch(e: React.FormEvent) {
        e.preventDefault()
        fetchUniversities(keyword)
    }

    async function handleToggleActive(university: University) {
        setActionErrors([])
        const endpoint = university.isActive ? "deactivate" : "activate"

        try {
            const response = await axios.patch<University>(
                `${API_BASE_URL}/universities/${university.id}/${endpoint}`,
                {},
                getAuthHeaders(),
            )
            setUniversities((prev) =>
                prev.map((item) =>
                    item.id === university.id ? response.data : item,
                ),
            )
        } catch (error) {
            setActionErrors(extractErrorMessages(error))
        }
    }

    async function handleDelete(id: string) {
        if (!window.confirm("Delete this university?")) {
            return
        }
        setActionErrors([])

        try {
            await axios.delete(
                `${API_BASE_URL}/universities/${id}`,
                getAuthHeaders(),
            )
            setUniversities((prev) => prev.filter((item) => item.id !== id))
        } catch (error) {
            setActionErrors(extractErrorMessages(error))
        }
    }

    const countries = Array.from(new Set(universities.map((u) => u.country)))

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <h1 className="text-2xl font-bold">Universities</h1>
                <Link
                    href="/universities/new"
                    className="bg-black text-white px-4 py-2 rounded text-sm"
                >
                    Add University
                </Link>
            </div>
            <form onSubmit={handleSearch} className="flex flex-wrap gap-2 mb-4">
                <input
                    type="text"
                    placeholder="Search by name, country or city..."
                    className="border border-neutral-400 px-3 py-2 rounded flex-1 min-w-[220px]"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                />
                <button
                    type="submit"
                    className="bg-black text-white px-4 py-2 rounded"
                >
                    Search
                </button>
            </form>
            {
                countries.length > 0 ? (
                    <div className="flex flex-wrap gap-2 mb-6">
                        <span className="text-sm text-neutral-600 py-1">Countries:</span>
                        {
                            countries.map((c) => (
                                <Link
                                    key={c}
                                    href={`/universities/country/${encodeURIComponent(c)}`}
                                    className="border border-neutral-300 px-3 py-1 rounded text-sm text-black hover:bg-neutral-100"
                                >
                                    {c}
                                </Link>
                            ))
                        }
                    </div>
                ) : null
            }
            {
                actionErrors.length > 0 ? (
                    <div className="border border-red-600 text-red-700 p-4 rounded mb-4">
                        {
                            actionErrors.map((err, index) => (
                                <p key={index}>{err}</p>
                            ))
                        }
                    </div>
                ) : null
            }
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
                                <UniversityCard
                                    key={u.id}
                                    university={u}
                                    onToggleActive={handleToggleActive}
                                    onDelete={handleDelete}
                                ></UniversityCard>
                            ))
                        }
                    </div>
                )
            }
        </div>
    )
}
