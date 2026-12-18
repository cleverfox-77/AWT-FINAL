import Link from "next/link"
import { connection } from "next/server"
import { Suspense } from "react"
import RenderInfo from "@/custom_components/RenderInfo"
import { fetchUniversitiesServer } from "@/lib/serverApi"

async function SSRContent() {
    await connection()
    const { universities, error } = await fetchUniversitiesServer()
    const renderTime = new Date().toLocaleTimeString()

    return (
        <div>
            <RenderInfo label="SSR Server Render Time" time={renderTime}></RenderInfo>
            {
                error ? (
                    <div className="border border-red-600 bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300 p-4 rounded-md text-sm">
                        <p>{error}</p>
                    </div>
                ) : (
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
                )
            }
        </div>
    )
}

export default function SSRPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold text-brand dark:text-white mb-2">
                SSR: Server-Side Rendering
            </h1>
            <p className="mb-4">
                <Link
                    href="/rendering"
                    className="underline text-sm text-black dark:text-white hover:opacity-70 transition-opacity"
                >
                    Back to Rendering
                </Link>
            </p>
            <Suspense fallback={<p>Loading...</p>}>
                <SSRContent></SSRContent>
            </Suspense>
        </div>
    )
}
