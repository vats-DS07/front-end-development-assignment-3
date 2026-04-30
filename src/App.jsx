import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";

// Initial student data
const initialStudents = [
  { id: 1, name: "Ananya Sharma", score: 78 },
  { id: 2, name: "Rohan Mehta", score: 34 },
  { id: 3, name: "Priya Singh", score: 91 },
  { id: 4, name: "Aditya Kumar", score: 55 },
  { id: 5, name: "Sneha Joshi", score: 28 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  // Add a new student to the list
  function addStudent(name, score) {
    const newStudent = {
      id: Date.now(),
      name: name,
      score: parseInt(score),
    };
    setStudents([...students, newStudent]);
  }

  // Update score of an existing student
  function updateScore(id, newScore) {
    const updated = students.map((student) => {
      if (student.id === id) {
        return { ...student, score: parseInt(newScore) || 0 };
      }
      return student;
    });
    setStudents(updated);
  }

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <StudentTable students={students} onUpdateScore={updateScore} />
        <AddStudentForm onAddStudent={addStudent} />
      </main>
    </div>
  );
}

export default App;
