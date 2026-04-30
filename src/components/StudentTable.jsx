import StudentRow from "./StudentRow";

function StudentTable({ students, onUpdateScore }) {
  return (
    <div className="table-card">
      <div className="table-header-row">
        <div>
          <div className="card-top">
            <span className="card-dot"></span>
            <h2 className="section-title">Student Records</h2>
          </div>
          <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "3px" }}>
            Manage and update individual student scores
          </p>
        </div>
        <span className="student-count">{students.length} Students</span>
      </div>

      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Score</th>
              <th>Update Score</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <StudentRow
                key={student.id}
                student={student}
                index={index + 1}
                onUpdateScore={onUpdateScore}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentTable;
