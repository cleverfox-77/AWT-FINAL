import axios from "axios"

export const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1"

export function getToken(): string | null {
    if (typeof window === "undefined") {
        return null
    }
    return localStorage.getItem("access_token")
}

export function getAuthHeaders() {
    const token = getToken()
    if (!token) {
        return {}
    }
    return {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    }
}

export function extractErrorMessages(error: unknown): string[] {
    if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message
        if (Array.isArray(message)) {
            return message.map((item) => String(item))
        }
        if (typeof message === "string" && message.trim().length > 0) {
            return [message]
        }
        if (error.message) {
            return [error.message]
        }
    }
    if (error instanceof Error && error.message) {
        return [error.message]
    }
    return ["Request failed"]
}
