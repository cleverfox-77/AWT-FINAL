import './App.css'

interface courseTagProp {
    courseName: string,
    color: string,
}

export default function CourseTag({ courseName, color }: courseTagProp) {
    return (
        <span className="courseTag" style={{ backgroundColor: color }}>{courseName}</span>
    )
}
