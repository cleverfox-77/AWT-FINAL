"use client"

import axios from "axios"
import { useState } from "react"
import Button from "./Button"
import { API_BASE_URL, extractErrorMessages, getAuthHeaders } from "@/lib/api"

type cityWebsiteFormProp = {
    universityId: string,
    initialCity: string,
    initialWebsite: string,
    onUpdated: () => Promise<void>,
}

export default function CityWebsiteForm({
    universityId,
    initialCity,
    initialWebsite,
    onUpdated,
}: cityWebsiteFormProp) {
    const [city, setCity] = useState<string>(initialCity)
    const [website, setWebsite] = useState<string>(initialWebsite)
    const [errors, setErrors] = useState<string[]>([])
    const [submitting, setSubmitting] = useState<boolean>(false)

    const websiteInvalid =
        errors.length > 0 && errors.some((item) => item.toLowerCase().includes("website"))

    async function handleUpdate(e: React.FormEvent) {
        e.preventDefault()
        setErrors([])
        setSubmitting(true)

        const payload: { city?: string, website?: string } = {}
        if (city.trim().length > 0) {
            payload.city = city.trim()
        }
        if (website.trim().length > 0) {
            payload.website = website.trim()
        }

        try {
            await axios.patch(
                `${API_BASE_URL}/universities/${universityId}`,
                payload,
                getAuthHeaders(),
            )
            await onUpdated()
        } catch (error) {
            setErrors(extractErrorMessages(error))
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-4 rounded-md mb-6">
            <h2 className="text-base font-bold mb-3">Quick Update City &amp; Website</h2>
            {
                errors.length > 0 ? (
                    <div className="border border-red-600 bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300 p-3 rounded-md mb-3 text-sm">
                        {
                            errors.map((err, index) => (
                                <p key={index}>{err}</p>
                            ))
                        }
                    </div>
                ) : null
            }
            <form onSubmit={handleUpdate} className="space-y-3">
                <div>
                    <label htmlFor="quick-city" className="block text-sm font-medium mb-1">
                        City
                    </label>
                    <input
                        id="quick-city"
                        type="text"
                        className="w-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3 py-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="quick-website" className="block text-sm font-medium mb-1">
                        Website
                    </label>
                    <input
                        id="quick-website"
                        type="text"
                        className={`w-full border ${
                            websiteInvalid
                                ? "border-red-600 dark:border-red-500"
                                : "border-neutral-300 dark:border-neutral-700"
                        } bg-white dark:bg-neutral-950 px-3 py-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white`}
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                    />
                </div>
                <Button type="submit" disabled={submitting}>
                    {submitting ? "Updating..." : "Update"}
                </Button>
            </form>
        </div>
    )
}
