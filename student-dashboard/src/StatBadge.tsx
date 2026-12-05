import './App.css'
import PropTypes from 'prop-types'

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

StatBadge.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
}
