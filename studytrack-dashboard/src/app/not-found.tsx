import Link from "next/link"

export default function NotFound() {
    return (
        <div className="py-10">
            <h1 className="text-2xl font-bold mb-2">Resource Not Found</h1>
            <p className="text-neutral-600 mb-4">Your requested resource was not found.</p>
            <Link href="/universities" className="underline text-black">
                Back to universities
            </Link>
        </div>
    )
}
