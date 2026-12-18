import Link from "next/link"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { universities } from "@/data/universities"

async function UniversityDetailsContent({
    params,
}: {
    params: Promise<{ id: string }>,
}) {
    const { id } = await params
    const university = universities.find((u) => u.id === id)

    if (!university) {
        notFound()
    }

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">{university.name}</h1>
            <div className="border border-neutral-300 p-4 rounded space-y-2 mb-4">
                <p>ID: {university.id}</p>
                <p>Country: {university.country}</p>
                <p>City: {university.city ?? "No city"}</p>
                <p>Website: {university.website ?? "No website"}</p>
                <p>Description: {university.description ?? "No description"}</p>
                <p>Status: {university.isActive ? "Active" : "Inactive"}</p>
                <p>Created At: {university.createdAt}</p>
                <p>Updated At: {university.updatedAt}</p>
            </div>
            <Link href="/universities" className="underline text-black">
                Back to universities
            </Link>
        </div>
    )
}

export default function UniversityDetailsPage({
    params,
}: {
    params: Promise<{ id: string }>,
}) {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <UniversityDetailsContent params={params}></UniversityDetailsContent>
        </Suspense>
    )
}
