import './App.css'
import PropTypes from 'prop-types'

interface dashboardHeaderProp {
    title: string,
    tagline: string,
    favoriteCount: number,
}

export default function DashboardHeader({ title, tagline, favoriteCount }: dashboardHeaderProp) {
    return (
        <header className="dashboardHeader">
            <h1>{title}</h1>
            <p>{tagline}</p>
            <nav className="navBar">
                <a href="#">Home</a>
                <a href="#">Students</a>
                <a href="#">Courses</a>
                <a href="#">Results</a>
            </nav>
            <div className="favoriteCount">★ Favorites: {favoriteCount}</div>
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    favoriteCount: PropTypes.number.isRequired,
}
