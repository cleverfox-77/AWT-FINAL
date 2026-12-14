import { useEffect, useState } from 'react'
import './App.css'
import DashboardHeader from './DashboardHeader'
import SearchBar from './SearchBar'
import SortControls from './SortControls'
import StatBadge from './StatBadge'
import StudentCard from './StudentCard'

export type Course = {
  courseName: string,
  color: string,
}

export type Student = {
  name: string,
  id: string,
  avatar: string,
  gpa: number,
  major: string,
  credits: number,
  courses: Course[],
}

const stu1: Student = {
  name: "Mr. Meow",
  id: "23-98999-2",
  avatar: "https://i.pravatar.cc/150?img=11",
  gpa: 3.85,
  major: "Computer Science",
  credits: 90,
  courses: [
    { courseName: "AWT", color: "#3b82f6" },
    { courseName: "DBMS", color: "#10b981" },
  ],
}

const stu2: Student = {
  name: "Mr. Tom",
  id: "23-98932-3",
  avatar: "https://i.pravatar.cc/150?img=12",
  gpa: 2.75,
  major: "Software Engineering",
  credits: 72,
  courses: [
    { courseName: "OOP", color: "#f59e0b" },
    { courseName: "Data Structures", color: "#ef4444" },
  ],
}

const stu3: Student = {
  name: "Mr. Sam",
  id: "25-98932-3",
  avatar: "https://i.pravatar.cc/150?img=13",
  gpa: 3.40,
  major: "Computer Engineering",
  credits: 60,
  courses: [
    { courseName: "Networking", color: "#8b5cf6" },
    { courseName: "AWT", color: "#3b82f6" },
  ],
}

const stu4: Student = {
  name: "Mr. Jerry",
  id: "24-91234-1",
  avatar: "https://i.pravatar.cc/150?img=14",
  gpa: 3.10,
  major: "Data Science",
  credits: 84,
  courses: [
    { courseName: "Machine Learning", color: "#ec4899" },
    { courseName: "Statistics", color: "#14b8a6" },
  ],
}

const initialStudents: Student[] = [stu1, stu2, stu3, stu4]

function App() {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])
  const [sortBy, setSortBy] = useState<string>("default")

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(initialStudents)
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  function handleToggleFavorite(studentId: string) {
    setFavoriteIds((prev) =>
      prev.includes(studentId)
        ? prev.filter((item) => item !== studentId)
        : [...prev, studentId]
    )
  }

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.major.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const displayedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name)
    }
    if (sortBy === "gpa") {
      return b.gpa - a.gpa
    }
    return 0
  })

  useEffect(() => {
    document.title = `Dashboard — ${filteredStudents.length} ${filteredStudents.length === 1 ? "Student" : "Students"}`
  }, [filteredStudents.length])

  return (
    <>
      <DashboardHeader title="Student Dashboard" tagline="Track students, courses and results in one place" favoriteCount={favoriteIds.length}></DashboardHeader>
      <div className="statRow">
        <StatBadge label="Total Students" value={students.length}></StatBadge>
        <StatBadge label="Semester" value="Fall 26-27"></StatBadge>
      </div>
      <div className="controlsRow">
        <SearchBar query={searchQuery} onQueryChange={setSearchQuery}></SearchBar>
        <SortControls sortBy={sortBy} onSortChange={setSortBy}></SortControls>
      </div>
      {
        loading ? (
          <div className="loadingBox">
            <div className="spinner"></div>
            <p>Loading students...</p>
          </div>
        ) : displayedStudents.length === 0 ? (
          <p className="emptyMessage">No students found.</p>
        ) : (
          <div className="cardList">
            {
              displayedStudents.map((s) => (
                <StudentCard key={s.id} name={s.name} id={s.id} avatar={s.avatar} gpa={s.gpa} major={s.major} credits={s.credits} courses={s.courses} isFavorite={favoriteIds.includes(s.id)} onToggleFavorite={handleToggleFavorite}></StudentCard>
              ))
            }
          </div>
        )
      }
    </>
  )
}

export default App
