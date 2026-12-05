import './App.css'

interface statBadgeProp {
    label: string,
    value: string | number,
}

export default function StatBadge({ label, value }: statBadgeProp) {
    return (
        <div className="statBadge">
            <span className="statLabel">{label}:</span>
            <span className="statValue">{value}</span>
        </div>
    )
}
