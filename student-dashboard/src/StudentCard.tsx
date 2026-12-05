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
}

export default function StudentCard({ name, id, avatar, gpa, major, credits, courses }: studentCardProp) {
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
}
