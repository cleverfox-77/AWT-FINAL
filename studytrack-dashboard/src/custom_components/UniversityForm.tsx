"use client"

import { useState } from "react"
import Button from "./Button"

export type UniversityFormValues = {
    name: string,
    country: string,
    city: string,
    website: string,
    description: string,
}

export type UniversityFormPayload = {
    name: string,
    country: string,
    city?: string,
    website?: string,
    description?: string,
}

type universityFormProp = {
    initialValues: UniversityFormValues,
    onSubmit: (payload: UniversityFormPayload) => Promise<void>,
    submitLabel: string,
    submitting: boolean,
    errors: string[],
}

export default function UniversityForm({
    initialValues,
    onSubmit,
    submitLabel,
    submitting,
    errors,
}: universityFormProp) {
    const [name, setName] = useState<string>(initialValues.name)
    const [country, setCountry] = useState<string>(initialValues.country)
    const [city, setCity] = useState<string>(initialValues.city)
    const [website, setWebsite] = useState<string>(initialValues.website)
    const [description, setDescription] = useState<string>(initialValues.description)

    const hasError = errors.length > 0
    const nameInvalid = hasError && name.trim().length === 0
    const countryInvalid = hasError && country.trim().length === 0
    const websiteInvalid =
        hasError && errors.some((item) => item.toLowerCase().includes("website"))

    function inputBorder(invalid: boolean) {
        return invalid
            ? "border-red-600 dark:border-red-500"
            : "border-neutral-300 dark:border-neutral-700"
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        const payload: UniversityFormPayload = {
            name: name.trim(),
            country: country.trim(),
        }

        if (city.trim().length > 0) {
            payload.city = city.trim()
        }
        if (website.trim().length > 0) {
            payload.website = website.trim()
        }
        if (description.trim().length > 0) {
            payload.description = description.trim()
        }

        await onSubmit(payload)
    }

    return (
        <div>
            {
                errors.length > 0 ? (
                    <div className="border border-red-600 bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300 p-3 rounded-md mb-4 text-sm">
                        {
                            errors.map((err, index) => (
                                <p key={index}>{err}</p>
                            ))
                        }
                    </div>
                ) : null
            }
            <form
                onSubmit={handleSubmit}
                className="space-y-4 border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-5 rounded-md"
            >
                <div>
                    <label htmlFor="uni-name" className="block text-sm font-medium mb-1">
                        Name
                    </label>
                    <input
                        id="uni-name"
                        type="text"
                        className={`w-full border ${inputBorder(nameInvalid)} bg-white dark:bg-neutral-950 px-3 py-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white`}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="uni-country" className="block text-sm font-medium mb-1">
                        Country
                    </label>
                    <input
                        id="uni-country"
                        type="text"
                        className={`w-full border ${inputBorder(countryInvalid)} bg-white dark:bg-neutral-950 px-3 py-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white`}
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="uni-city" className="block text-sm font-medium mb-1">
                        City (optional)
                    </label>
                    <input
                        id="uni-city"
                        type="text"
                        className="w-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3 py-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="uni-website" className="block text-sm font-medium mb-1">
                        Website (optional)
                    </label>
                    <input
                        id="uni-website"
                        type="text"
                        className={`w-full border ${inputBorder(websiteInvalid)} bg-white dark:bg-neutral-950 px-3 py-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white`}
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="uni-description" className="block text-sm font-medium mb-1">
                        Description (optional)
                    </label>
                    <textarea
                        id="uni-description"
                        rows={3}
                        className="w-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3 py-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>
                <Button type="submit" disabled={submitting}>
                    {submitting ? "Saving..." : submitLabel}
                </Button>
            </form>
        </div>
    )
}
