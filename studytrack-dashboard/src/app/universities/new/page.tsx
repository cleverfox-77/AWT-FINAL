"use client"

import axios from "axios"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import UniversityForm, { type UniversityFormPayload } from "@/custom_components/UniversityForm"
import { API_BASE_URL, extractErrorMessages, getAuthHeaders } from "@/lib/api"

export default function NewUniversityPage() {
    const router = useRouter()
    const [errors, setErrors] = useState<string[]>([])
    const [submitting, setSubmitting] = useState<boolean>(false)

    async function handleCreate(payload: UniversityFormPayload) {
        setErrors([])
        setSubmitting(true)

        try {
            await axios.post(
                `${API_BASE_URL}/universities`,
                payload,
                getAuthHeaders(),
            )
            router.push("/universities")
        } catch (error) {
            setErrors(extractErrorMessages(error))
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="max-w-lg mx-auto">
            <h1 className="text-2xl font-bold text-brand dark:text-white mb-4">
                Add University
            </h1>
            <UniversityForm
                initialValues={{
                    name: "",
                    country: "",
                    city: "",
                    website: "",
                    description: "",
                }}
                onSubmit={handleCreate}
                submitLabel="Create University"
                submitting={submitting}
                errors={errors}
            ></UniversityForm>
            <p className="mt-4">
                <Link
                    href="/universities"
                    className="underline text-black dark:text-white hover:opacity-70 transition-opacity text-sm"
                >
                    Back to universities
                </Link>
            </p>
        </div>
    )
}
