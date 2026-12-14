import './App.css'
import PropTypes from 'prop-types'

interface searchBarProp {
    query: string,
    onQueryChange: (value: string) => void,
}

export default function SearchBar({ query, onQueryChange }: searchBarProp) {
    return (
        <div className="searchBar">
            <input
                className="searchInput"
                type="text"
                placeholder="Search by name or major..."
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
            />
        </div>
    )
}

SearchBar.propTypes = {
    query: PropTypes.string.isRequired,
    onQueryChange: PropTypes.func.isRequired,
}
