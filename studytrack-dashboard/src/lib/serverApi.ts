import axios from "axios"
import { API_BASE_URL, extractErrorMessages } from "./api"
import type { University } from "@/types/university"

export async function fetchUniversitiesServer(): Promise<{
    universities: University[],
    error: string | null,
}> {
    const email = process.env.STUDYTRACK_EMAIL
    const password = process.env.STUDYTRACK_PASSWORD

    if (!email || !password) {
        return {
            universities: [],
            error: "Missing STUDYTRACK_EMAIL or STUDYTRACK_PASSWORD in environment",
        }
    }

    try {
        const loginResponse = await axios.post<{ accessToken: string }>(
            `${API_BASE_URL}/auth/login`,
            {
                email,
                password,
            },
        )
        const token = loginResponse.data.accessToken
        const response = await axios.get<{ data: University[] }>(
            `${API_BASE_URL}/universities?page=1&limit=50`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            },
        )
        return {
            universities: response.data.data,
            error: null,
        }
    } catch (error) {
        return {
            universities: [],
            error: extractErrorMessages(error).join(", "),
        }
    }
}
