"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {
    const pathname = usePathname()

    return (
        <nav className="border-b border-neutral-300 bg-white px-6 py-4 flex items-center justify-between">
            <span className="font-bold text-lg text-black">StudyTrack BD</span>
            <div className="flex items-center gap-6">
                <Link
                    href="/"
                    className={pathname === "/" ? "font-bold underline text-black" : "text-neutral-600 hover:text-black"}
                >
                    Home
                </Link>
                <Link
                    href="/universities"
                    className={pathname.startsWith("/universities") ? "font-bold underline text-black" : "text-neutral-600 hover:text-black"}
                >
                    Universities
                </Link>
                <Link
                    href="/about"
                    className={pathname === "/about" ? "font-bold underline text-black" : "text-neutral-600 hover:text-black"}
                >
                    About
                </Link>
                <Link
                    href="/help"
                    className={pathname === "/help" ? "font-bold underline text-black" : "text-neutral-600 hover:text-black"}
                >
                    Help
                </Link>
            </div>
        </nav>
    )
}
