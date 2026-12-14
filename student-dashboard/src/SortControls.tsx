import './App.css'
import PropTypes from 'prop-types'

interface sortControlsProp {
    sortBy: string,
    onSortChange: (sortType: string) => void,
}

export default function SortControls({ sortBy, onSortChange }: sortControlsProp) {
    return (
        <div className="sortControls">
            <button
                className={sortBy === "default" ? "sortButton sortActive" : "sortButton"}
                onClick={() => onSortChange("default")}
            >
                Default
            </button>
            <button
                className={sortBy === "name" ? "sortButton sortActive" : "sortButton"}
                onClick={() => onSortChange("name")}
            >
                Name (A-Z)
            </button>
            <button
                className={sortBy === "gpa" ? "sortButton sortActive" : "sortButton"}
                onClick={() => onSortChange("gpa")}
            >
                GPA (High-Low)
            </button>
        </div>
    )
}

SortControls.propTypes = {
    sortBy: PropTypes.string.isRequired,
    onSortChange: PropTypes.func.isRequired,
}
