"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState, useSyncExternalStore } from "react"
import Button from "./Button"
import ThemeToggle from "./ThemeToggle"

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
    const [menuOpen, setMenuOpen] = useState<boolean>(false)
    const userEmail = useSyncExternalStore(
        subscribeAuth,
        getAuthEmailSnapshot,
        getServerAuthSnapshot,
    )

    function handleLogout() {
        localStorage.removeItem("access_token")
        localStorage.removeItem("auth_user")
        window.dispatchEvent(new Event("auth-change"))
        setMenuOpen(false)
        router.push("/login")
    }

    function closeMenu() {
        setMenuOpen(false)
    }

    function linkClass(active: boolean) {
        return active
            ? "font-bold underline text-black dark:text-white"
            : "text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
    }

    return (
        <nav className="border-b border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-950">
            <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
                <Link
                    href="/"
                    onClick={closeMenu}
                    className="font-bold text-lg text-brand dark:text-white hover:opacity-80 transition-opacity"
                >
                    StudyTrack BD
                </Link>
                <div className="flex items-center gap-2 md:hidden">
                    <ThemeToggle></ThemeToggle>
                    <Button
                        variant="secondary"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? "Close" : "Menu"}
                    </Button>
                </div>
                <div className="hidden md:flex items-center gap-6">
                    <Link href="/" className={linkClass(pathname === "/")}>
                        Home
                    </Link>
                    <Link
                        href="/universities"
                        className={linkClass(pathname.startsWith("/universities"))}
                    >
                        Universities
                    </Link>
                    <Link
                        href="/rendering"
                        className={linkClass(pathname.startsWith("/rendering"))}
                    >
                        Rendering
                    </Link>
                    <Link href="/about" className={linkClass(pathname === "/about")}>
                        About
                    </Link>
                    <Link href="/help" className={linkClass(pathname === "/help")}>
                        Help
                    </Link>
                    <ThemeToggle></ThemeToggle>
                    {
                        userEmail ? (
                            <div className="flex items-center gap-3">
                                <span className="text-sm text-neutral-600 dark:text-neutral-400">
                                    {userEmail}
                                </span>
                                <Button variant="secondary" onClick={handleLogout}>
                                    Logout
                                </Button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link href="/login" className={linkClass(pathname === "/login")}>
                                    Login
                                </Link>
                                <Link href="/register" className={linkClass(pathname === "/register")}>
                                    Register
                                </Link>
                            </div>
                        )
                    }
                </div>
            </div>
            {
                menuOpen ? (
                    <div className="md:hidden border-t border-neutral-200 dark:border-neutral-800 px-4 py-3 flex flex-col gap-3">
                        <Link href="/" onClick={closeMenu} className={linkClass(pathname === "/")}>
                            Home
                        </Link>
                        <Link
                            href="/universities"
                            onClick={closeMenu}
                            className={linkClass(pathname.startsWith("/universities"))}
                        >
                            Universities
                        </Link>
                        <Link
                            href="/rendering"
                            onClick={closeMenu}
                            className={linkClass(pathname.startsWith("/rendering"))}
                        >
                            Rendering
                        </Link>
                        <Link href="/about" onClick={closeMenu} className={linkClass(pathname === "/about")}>
                            About
                        </Link>
                        <Link href="/help" onClick={closeMenu} className={linkClass(pathname === "/help")}>
                            Help
                        </Link>
                        {
                            userEmail ? (
                                <div className="flex items-center justify-between pt-2 border-t border-neutral-200 dark:border-neutral-800">
                                    <span className="text-sm text-neutral-600 dark:text-neutral-400">
                                        {userEmail}
                                    </span>
                                    <Button variant="secondary" onClick={handleLogout}>
                                        Logout
                                    </Button>
                                </div>
                            ) : (
                                <div className="flex flex-col gap-2 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                                    <Link href="/login" onClick={closeMenu} className={linkClass(pathname === "/login")}>
                                        Login
                                    </Link>
                                    <Link href="/register" onClick={closeMenu} className={linkClass(pathname === "/register")}>
                                        Register
                                    </Link>
                                </div>
                            )
                        }
                    </div>
                ) : null
            }
        </nav>
    )
}
