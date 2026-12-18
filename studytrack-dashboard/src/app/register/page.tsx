"use client"

import axios from "axios"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { API_BASE_URL, extractErrorMessages } from "@/lib/api"

export default function RegisterPage() {
    const router = useRouter()
    const [fullName, setFullName] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [errors, setErrors] = useState<string[]>([])
    const [submitting, setSubmitting] = useState<boolean>(false)

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setErrors([])
        setSubmitting(true)

        try {
            const response = await axios.post(`${API_BASE_URL}/auth/register`, {
                fullName,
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
            <h1 className="text-2xl font-bold mb-4">Register</h1>
            {
                errors.length > 0 ? (
                    <div className="border border-red-600 text-red-700 p-3 rounded mb-4">
                        {
                            errors.map((err, index) => (
                                <p key={index}>{err}</p>
                            ))
                        }
                    </div>
                ) : null
            }
            <form onSubmit={handleSubmit} className="space-y-4 border border-neutral-300 p-4 rounded">
                <div>
                    <label htmlFor="register-fullName" className="block text-sm font-bold mb-1">
                        Full Name
                    </label>
                    <input
                        id="register-fullName"
                        type="text"
                        className="w-full border border-neutral-400 px-3 py-2 rounded"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="register-email" className="block text-sm font-bold mb-1">
                        Email
                    </label>
                    <input
                        id="register-email"
                        type="email"
                        className="w-full border border-neutral-400 px-3 py-2 rounded"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="register-password" className="block text-sm font-bold mb-1">
                        Password
                    </label>
                    <input
                        id="register-password"
                        type="password"
                        className="w-full border border-neutral-400 px-3 py-2 rounded"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button
                    type="submit"
                    disabled={submitting}
                    className="bg-black text-white px-4 py-2 rounded"
                >
                    {submitting ? "Registering..." : "Register"}
                </button>
            </form>
            <p className="mt-4 text-sm text-neutral-600">
                Already have an account?{" "}
                <Link href="/login" className="underline text-black">
                    Login
                </Link>
            </p>
        </div>
    )
}
