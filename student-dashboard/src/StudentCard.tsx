import { useState } from 'react'
import './App.css'
import PropTypes from 'prop-types'
import type { Course } from './App'
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'

interface studentCardProp {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    credits: number,
    courses: Course[],
    isFavorite: boolean,
    onToggleFavorite: (studentId: string) => void,
}

export default function StudentCard({ name, id, avatar, gpa, major, credits, courses, isFavorite, onToggleFavorite }: studentCardProp) {
    const [isFav, setIsFav] = useState<boolean>(isFavorite)

    function handleFavoriteClick() {
        setIsFav(!isFav)
        onToggleFavorite(id)
    }

    return (
        <div className="studentCard">
            <img className="avatar" src={avatar} alt={name} />
            <h3>{name}</h3>
            <p>Id: {id}</p>
            <p>Major: {major}</p>
            <div className="statRow">
                <StatBadge label="GPA" value={gpa}></StatBadge>
                <StatBadge label="Credits" value={credits}></StatBadge>
            </div>
            <div className="courseList">
                {
                    courses.map((c, index) => (
                        <CourseTag key={index} courseName={c.courseName} color={c.color}></CourseTag>
                    ))
                }
            </div>
            <button
                className={isFav ? "favButton favActive" : "favButton"}
                onClick={handleFavoriteClick}
            >
                {isFav ? "★ Favorited" : "☆ Favorite"}
            </button>
        </div>
    )
}

StudentCard.propTypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    credits: PropTypes.number.isRequired,
    courses: PropTypes.arrayOf(
        PropTypes.shape({
            courseName: PropTypes.string.isRequired,
            color: PropTypes.string.isRequired,
        }).isRequired
    ).isRequired,
    isFavorite: PropTypes.bool.isRequired,
    onToggleFavorite: PropTypes.func.isRequired,
}
