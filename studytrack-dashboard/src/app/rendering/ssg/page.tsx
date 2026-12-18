import Link from "next/link"
import { cacheLife } from "next/cache"
import RenderInfo from "@/custom_components/RenderInfo"
import { fetchUniversitiesServer } from "@/lib/serverApi"

export default async function SSGPage() {
    "use cache"
    cacheLife("max")
    const { universities, error } = await fetchUniversitiesServer()
    const renderTime = new Date().toLocaleTimeString()

    return (
        <div>
            <h1 className="text-2xl font-bold text-brand dark:text-white mb-2">
                SSG: Static Site Generation
            </h1>
            <p className="mb-4">
                <Link
                    href="/rendering"
                    className="underline text-sm text-black dark:text-white hover:opacity-70 transition-opacity"
                >
                    Back to Rendering
                </Link>
            </p>
            <RenderInfo label="SSG Static Build Time" time={renderTime}></RenderInfo>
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
