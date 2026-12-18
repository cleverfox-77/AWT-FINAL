export default function HelpPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold mb-2">Help</h1>
            <p className="text-neutral-700 mb-4">
                Use the navigation bar to browse universities, view details, check rendering modes, and manage your account.
            </p>
            <ul className="list-disc pl-5 text-neutral-700 space-y-1">
                <li>Home shows summary counts across universities and countries.</li>
                <li>Universities lists all registered partner institutions.</li>
                <li>About displays student and project information.</li>
            </ul>
        </div>
    )
}
