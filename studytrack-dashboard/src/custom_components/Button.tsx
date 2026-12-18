"use client"

import type { ReactNode } from "react"

type buttonProp = {
    variant?: "primary" | "secondary" | "danger",
    type?: "button" | "submit" | "reset",
    disabled?: boolean,
    onClick?: () => void,
    children: ReactNode,
    className?: string,
}

export default function Button({
    variant = "primary",
    type = "button",
    disabled = false,
    onClick,
    children,
    className = "",
}: buttonProp) {
    const baseStyle =
        "px-3 py-2 rounded text-sm font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"

    let variantStyle =
        "bg-brand hover:bg-brand-dark text-white dark:bg-white dark:text-black dark:hover:bg-neutral-200"

    if (variant === "secondary") {
        variantStyle =
            "border border-neutral-400 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800"
    } else if (variant === "danger") {
        variantStyle =
            "border border-red-600 bg-white dark:bg-neutral-900 text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950"
    }

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`${baseStyle} ${variantStyle} ${className}`.trim()}
        >
            {children}
        </button>
    )
}
