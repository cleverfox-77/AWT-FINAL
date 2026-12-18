import Link from "next/link"

export default function RenderingPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold text-brand dark:text-white mb-2">
                Rendering Modes
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6 text-sm">
                Compare how the same StudyTrack BD university data is rendered using CSR, SSR, and SSG.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-4 rounded-md">
                    <h2 className="font-bold text-lg mb-2">CSR</h2>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                        Client-Side Rendering fetches data in the browser after the page loads.
                    </p>
                    <Link
                        href="/rendering/csr"
                        className="underline text-sm text-black dark:text-white hover:opacity-70 transition-opacity"
                    >
                        Open CSR Page
                    </Link>
                </div>
                <div className="border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-4 rounded-md">
                    <h2 className="font-bold text-lg mb-2">SSR</h2>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                        Server-Side Rendering fetches fresh data on the server for each request.
                    </p>
                    <Link
                        href="/rendering/ssr"
                        className="underline text-sm text-black dark:text-white hover:opacity-70 transition-opacity"
                    >
                        Open SSR Page
                    </Link>
                </div>
                <div className="border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-4 rounded-md">
                    <h2 className="font-bold text-lg mb-2">SSG</h2>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                        Static Site Generation caches the server response across requests.
                    </p>
                    <Link
                        href="/rendering/ssg"
                        className="underline text-sm text-black dark:text-white hover:opacity-70 transition-opacity"
                    >
                        Open SSG Page
                    </Link>
                </div>
            </div>
        </div>
    )
}
