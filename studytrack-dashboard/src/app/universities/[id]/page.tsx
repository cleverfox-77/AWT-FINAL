"use client"

import axios from "axios"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Suspense, useCallback, useEffect, useState } from "react"
import CityWebsiteForm from "@/custom_components/CityWebsiteForm"
import { API_BASE_URL, extractErrorMessages, getAuthHeaders } from "@/lib/api"
import type { Program, University } from "@/types/university"

function UniversityDetailsContent() {
    const params = useParams<{ id: string }>()
    const id = params.id
    const [university, setUniversity] = useState<University | null>(null)
    const [programs, setPrograms] = useState<Program[]>([])
    const [programError, setProgramError] = useState<string>("")
    const [actionErrors, setActionErrors] = useState<string[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errors, setErrors] = useState<string[]>([])
    const [isUnauthorized, setIsUnauthorized] = useState<boolean>(false)

    const reloadUniversity = useCallback(async () => {
        setErrors([])
        setProgramError("")
        setIsUnauthorized(false)

        try {
            const response = await axios.get<University>(
                `${API_BASE_URL}/universities/${id}`,
                getAuthHeaders(),
            )
            const loaded = response.data
            setUniversity(loaded)

            if (loaded.isActive) {
                try {
                    const programResponse = await axios.get<{ data: Program[] }>(
                        `${API_BASE_URL}/universities/${id}/programs`,
                        getAuthHeaders(),
                    )
                    setPrograms(programResponse.data.data)
                } catch (err) {
                    setProgramError(extractErrorMessages(err).join(", "))
                }
            } else {
                setPrograms([])
            }
        } catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 401) {
                setIsUnauthorized(true)
            }
            setErrors(extractErrorMessages(error))
        }
    }, [id])

    useEffect(() => {
        async function loadInitial() {
            await reloadUniversity()
            setLoading(false)
        }

        loadInitial()
    }, [reloadUniversity])

    async function handleToggleActive() {
        if (!university) {
            return
        }
        setActionErrors([])
        const endpoint = university.isActive ? "deactivate" : "activate"

        try {
            await axios.patch(
                `${API_BASE_URL}/universities/${university.id}/${endpoint}`,
                {},
                getAuthHeaders(),
            )
            await reloadUniversity()
        } catch (error) {
            setActionErrors(extractErrorMessages(error))
        }
    }

    if (loading) {
        return <p>Loading...</p>
    }

    if (errors.length > 0) {
        return (
            <div>
                <div className="border border-red-600 text-red-700 p-4 rounded mb-4">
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
                <Link href="/universities" className="underline text-black">
                    Back to universities
                </Link>
            </div>
        )
    }

    if (!university) {
        return (
            <div>
                <p>University not found</p>
                <Link href="/universities" className="underline text-black">
                    Back to universities
                </Link>
            </div>
        )
    }

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <h1 className="text-2xl font-bold">{university.name}</h1>
                <div className="flex flex-wrap items-center gap-2">
                    <Link
                        href={`/universities/${university.id}/edit`}
                        className="border border-black px-3 py-1 rounded text-sm text-black"
                    >
                        Edit
                    </Link>
                    <button
                        type="button"
                        onClick={handleToggleActive}
                        className="bg-black text-white px-3 py-1 rounded text-sm"
                    >
                        Toggle Active
                    </button>
                </div>
            </div>
            {
                actionErrors.length > 0 ? (
                    <div className="border border-red-600 text-red-700 p-3 rounded mb-4">
                        {
                            actionErrors.map((err, index) => (
                                <p key={index}>{err}</p>
                            ))
                        }
                    </div>
                ) : null
            }
            <div className="border border-neutral-300 p-4 rounded space-y-2 mb-6">
                <p>ID: {university.id}</p>
                <p>Country: {university.country}</p>
                <p>City: {university.city ?? "No city"}</p>
                <p>Website: {university.website ?? "No website"}</p>
                <p>Description: {university.description ?? "No description"}</p>
                <p>Status: {university.isActive ? "Active" : "Inactive"}</p>
                <p>Created At: {university.createdAt}</p>
                <p>Updated At: {university.updatedAt}</p>
            </div>
            <CityWebsiteForm
                key={`${university.city ?? ""}-${university.website ?? ""}`}
                universityId={university.id}
                initialCity={university.city ?? ""}
                initialWebsite={university.website ?? ""}
                onUpdated={reloadUniversity}
            ></CityWebsiteForm>
            <h2 className="text-xl font-bold mb-2">Programs</h2>
            {
                programError ? (
                    <p className="text-red-700 mb-4">{programError}</p>
                ) : !university.isActive ? (
                    <p className="text-neutral-600 mb-4">University is inactive.</p>
                ) : programs.length === 0 ? (
                    <p className="text-neutral-600 mb-4">No programs found.</p>
                ) : (
                    <div className="space-y-2 mb-6">
                        {
                            programs.map((p) => (
                                <div key={p.id} className="border border-neutral-300 p-3 rounded">
                                    <p className="font-bold">{p.name}</p>
                                    <p className="text-sm text-neutral-600">
                                        {p.degreeLevel} | {p.fieldOfStudy ?? "General"} | {p.languageOfInstruction ?? "N/A"} | {p.durationMonths ?? "-"} months
                                    </p>
                                </div>
                            ))
                        }
                    </div>
                )
            }
            <Link href="/universities" className="underline text-black">
                Back to universities
            </Link>
        </div>
    )
}

export default function UniversityDetailsPage() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <UniversityDetailsContent></UniversityDetailsContent>
        </Suspense>
    )
}
