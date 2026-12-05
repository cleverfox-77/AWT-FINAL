import './App.css'
import PropTypes from 'prop-types'

interface courseTagProp {
    courseName: string,
    color: string,
}

export default function CourseTag({ courseName, color }: courseTagProp) {
    return (
        <span className="courseTag" style={{ backgroundColor: color }}>{courseName}</span>
    )
}

CourseTag.propTypes = {
    courseName: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired,
}
