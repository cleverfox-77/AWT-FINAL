"use client"

import { useState } from "react"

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
                    <div className="border border-red-600 text-red-700 p-3 rounded mb-4">
                        {
                            errors.map((err, index) => (
                                <p key={index}>{err}</p>
                            ))
                        }
                    </div>
                ) : null
            }
            <form onSubmit={handleSubmit} className="space-y-4 border border-neutral-300 p-4 rounded">
                <div>
                    <label htmlFor="uni-name" className="block text-sm font-bold mb-1">
                        Name
                    </label>
                    <input
                        id="uni-name"
                        type="text"
                        className="w-full border border-neutral-400 px-3 py-2 rounded"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="uni-country" className="block text-sm font-bold mb-1">
                        Country
                    </label>
                    <input
                        id="uni-country"
                        type="text"
                        className="w-full border border-neutral-400 px-3 py-2 rounded"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="uni-city" className="block text-sm font-bold mb-1">
                        City (optional)
                    </label>
                    <input
                        id="uni-city"
                        type="text"
                        className="w-full border border-neutral-400 px-3 py-2 rounded"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="uni-website" className="block text-sm font-bold mb-1">
                        Website (optional)
                    </label>
                    <input
                        id="uni-website"
                        type="text"
                        className="w-full border border-neutral-400 px-3 py-2 rounded"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="uni-description" className="block text-sm font-bold mb-1">
                        Description (optional)
                    </label>
                    <textarea
                        id="uni-description"
                        rows={3}
                        className="w-full border border-neutral-400 px-3 py-2 rounded"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>
                <button
                    type="submit"
                    disabled={submitting}
                    className="bg-black text-white px-4 py-2 rounded"
                >
                    {submitting ? "Saving..." : submitLabel}
                </button>
            </form>
        </div>
    )
}
