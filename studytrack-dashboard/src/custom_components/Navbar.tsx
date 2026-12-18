"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useSyncExternalStore } from "react"

function subscribeAuth(callback: () => void) {
    window.addEventListener("auth-change", callback)
    window.addEventListener("storage", callback)
    return () => {
        window.removeEventListener("auth-change", callback)
        window.removeEventListener("storage", callback)
    }
}

function getAuthEmailSnapshot(): string | null {
    const rawUser = localStorage.getItem("auth_user")
    const token = localStorage.getItem("access_token")
    if (!token || !rawUser) {
        return null
    }
    try {
        const parsed = JSON.parse(rawUser) as { email?: string }
        return parsed.email ?? null
    } catch {
        return null
    }
}

function getServerAuthSnapshot(): string | null {
    return null
}

export default function Navbar() {
    const pathname = usePathname()
    const router = useRouter()
    const userEmail = useSyncExternalStore(
        subscribeAuth,
        getAuthEmailSnapshot,
        getServerAuthSnapshot,
    )

    function handleLogout() {
        localStorage.removeItem("access_token")
        localStorage.removeItem("auth_user")
        window.dispatchEvent(new Event("auth-change"))
        router.push("/login")
    }

    return (
        <nav className="border-b border-neutral-300 bg-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <span className="font-bold text-lg text-black">StudyTrack BD</span>
            <div className="flex flex-wrap items-center gap-6">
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
                {
                    userEmail ? (
                        <>
                            <span className="text-sm text-neutral-700">{userEmail}</span>
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="border border-black px-3 py-1 rounded text-sm text-black"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className={pathname === "/login" ? "font-bold underline text-black" : "text-neutral-600 hover:text-black"}
                            >
                                Login
                            </Link>
                            <Link
                                href="/register"
                                className={pathname === "/register" ? "font-bold underline text-black" : "text-neutral-600 hover:text-black"}
                            >
                                Register
                            </Link>
                        </>
                    )
                }
            </div>
        </nav>
    )
}
