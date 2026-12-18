import Link from "next/link"

export default function NotFound() {
    return (
        <div className="py-10">
            <h1 className="text-2xl font-bold text-brand dark:text-white mb-2">
                Resource Not Found
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                Your requested resource was not found.
            </p>
            <Link
                href="/universities"
                className="underline text-black dark:text-white hover:opacity-70 transition-opacity"
            >
                Back to universities
            </Link>
        </div>
    )
}
