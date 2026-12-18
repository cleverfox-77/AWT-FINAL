"use client"

import axios from "axios"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import Button from "@/custom_components/Button"
import { API_BASE_URL, extractErrorMessages } from "@/lib/api"

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [errors, setErrors] = useState<string[]>([])
    const [submitting, setSubmitting] = useState<boolean>(false)

    const hasError = errors.length > 0

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setErrors([])
        setSubmitting(true)

        try {
            const response = await axios.post(`${API_BASE_URL}/auth/login`, {
                email,
                password,
            })
            localStorage.setItem("access_token", response.data.accessToken)
            localStorage.setItem("auth_user", JSON.stringify(response.data.user))
            window.dispatchEvent(new Event("auth-change"))
            router.push("/universities")
        } catch (error) {
            setErrors(extractErrorMessages(error))
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="max-w-md mx-auto">
            <h1 className="text-2xl font-bold text-brand dark:text-white mb-4">Login</h1>
            {
                errors.length > 0 ? (
                    <div className="border border-red-600 bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300 p-3 rounded-md mb-4 text-sm">
                        {
                            errors.map((err, index) => (
                                <p key={index}>{err}</p>
                            ))
                        }
                    </div>
                ) : null
            }
            <form
                onSubmit={handleSubmit}
                className="space-y-4 border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-5 rounded-md"
            >
                <div>
                    <label htmlFor="login-email" className="block text-sm font-medium mb-1">
                        Email
                    </label>
                    <input
                        id="login-email"
                        type="email"
                        className={`w-full border ${
                            hasError
                                ? "border-red-600 dark:border-red-500"
                                : "border-neutral-300 dark:border-neutral-700"
                        } bg-white dark:bg-neutral-950 px-3 py-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white`}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="login-password" className="block text-sm font-medium mb-1">
                        Password
                    </label>
                    <input
                        id="login-password"
                        type="password"
                        className={`w-full border ${
                            hasError
                                ? "border-red-600 dark:border-red-500"
                                : "border-neutral-300 dark:border-neutral-700"
                        } bg-white dark:bg-neutral-950 px-3 py-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white`}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <Button type="submit" disabled={submitting}>
                    {submitting ? "Logging in..." : "Login"}
                </Button>
            </form>
            <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
                Need an account?{" "}
                <Link
                    href="/register"
                    className="underline text-black dark:text-white hover:opacity-70 transition-opacity"
                >
                    Register
                </Link>
            </p>
        </div>
    )
}
