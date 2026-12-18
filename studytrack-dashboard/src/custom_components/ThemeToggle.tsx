"use client"

import { useSyncExternalStore } from "react"
import Button from "./Button"

function subscribeTheme(callback: () => void) {
    window.addEventListener("theme-change", callback)
    window.addEventListener("storage", callback)
    return () => {
        window.removeEventListener("theme-change", callback)
        window.removeEventListener("storage", callback)
    }
}

function getThemeSnapshot(): string {
    if (document.documentElement.classList.contains("dark")) {
        return "dark"
    }
    return localStorage.getItem("theme") === "dark" ? "dark" : "light"
}

function getServerThemeSnapshot(): string {
    return "light"
}

export default function ThemeToggle() {
    const theme = useSyncExternalStore(
        subscribeTheme,
        getThemeSnapshot,
        getServerThemeSnapshot,
    )

    function toggleTheme() {
        const nextTheme = theme === "dark" ? "light" : "dark"
        if (nextTheme === "dark") {
            document.documentElement.classList.add("dark")
        } else {
            document.documentElement.classList.remove("dark")
        }
        localStorage.setItem("theme", nextTheme)
        window.dispatchEvent(new Event("theme-change"))
    }

    return (
        <Button variant="secondary" onClick={toggleTheme}>
            {theme === "dark" ? "Light" : "Dark"}
        </Button>
    )
}
