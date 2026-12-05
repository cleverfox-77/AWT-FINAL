import './App.css'
import PropTypes from 'prop-types'

interface dashboardHeaderProp {
    title: string,
    tagline: string,
}

export default function DashboardHeader({ title, tagline }: dashboardHeaderProp) {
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
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
}
