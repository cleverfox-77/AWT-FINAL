"use client"

import axios from "axios"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { Suspense, useEffect, useState } from "react"
import UniversityForm, { type UniversityFormPayload, type UniversityFormValues } from "@/custom_components/UniversityForm"
import { API_BASE_URL, extractErrorMessages, getAuthHeaders } from "@/lib/api"
import type { University } from "@/types/university"

function EditUniversityContent() {
    const params = useParams<{ id: string }>()
    const id = params.id
    const router = useRouter()
    const [initialValues, setInitialValues] = useState<UniversityFormValues | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [loadErrors, setLoadErrors] = useState<string[]>([])
    const [submitErrors, setSubmitErrors] = useState<string[]>([])
    const [submitting, setSubmitting] = useState<boolean>(false)

    useEffect(() => {
        async function loadUniversity() {
            try {
                const response = await axios.get<University>(
                    `${API_BASE_URL}/universities/${id}`,
                    getAuthHeaders(),
                )
                const u = response.data
                setInitialValues({
                    name: u.name,
                    country: u.country,
                    city: u.city ?? "",
                    website: u.website ?? "",
                    description: u.description ?? "",
                })
            } catch (error) {
                setLoadErrors(extractErrorMessages(error))
            } finally {
                setLoading(false)
            }
        }

        loadUniversity()
    }, [id])

    async function handleEdit(payload: UniversityFormPayload) {
        setSubmitErrors([])
        setSubmitting(true)

        try {
            await axios.patch(
                `${API_BASE_URL}/universities/${id}`,
                payload,
                getAuthHeaders(),
            )
            router.push(`/universities/${id}`)
        } catch (error) {
            setSubmitErrors(extractErrorMessages(error))
        } finally {
            setSubmitting(false)
        }
    }

    if (loading) {
        return (
            <div className="max-w-lg mx-auto space-y-4">
                <div className="h-8 w-48 bg-neutral-200 dark:bg-neutral-800 rounded animate-pulse"></div>
                <div className="h-64 border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 rounded-md animate-pulse"></div>
            </div>
        )
    }

    if (loadErrors.length > 0 || !initialValues) {
        return (
            <div className="max-w-lg mx-auto">
                <div className="border border-red-600 bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300 p-4 rounded-md mb-4 text-sm">
                    {
                        loadErrors.map((err, index) => (
                            <p key={index}>{err}</p>
                        ))
                    }
                </div>
                <Link
                    href={`/universities/${id}`}
                    className="underline text-black dark:text-white hover:opacity-70 transition-opacity text-sm"
                >
                    Back to details
                </Link>
            </div>
        )
    }

    return (
        <div className="max-w-lg mx-auto">
            <h1 className="text-2xl font-bold text-brand dark:text-white mb-4">
                Edit University
            </h1>
            <UniversityForm
                initialValues={initialValues}
                onSubmit={handleEdit}
                submitLabel="Save Changes"
                submitting={submitting}
                errors={submitErrors}
            ></UniversityForm>
            <p className="mt-4">
                <Link
                    href={`/universities/${id}`}
                    className="underline text-black dark:text-white hover:opacity-70 transition-opacity text-sm"
                >
                    Back to details
                </Link>
            </p>
        </div>
    )
}

export default function EditUniversityPage() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <EditUniversityContent></EditUniversityContent>
        </Suspense>
    )
}
