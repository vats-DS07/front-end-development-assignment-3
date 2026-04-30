import { useState } from "react";

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter a student name.");
      return;
    }
    if (score === "" || score < 0 || score > 100) {
      setError("Please enter a valid score between 0 and 100.");
      return;
    }

    onAddStudent(name.trim(), score);
    setName("");
    setScore("");
    setError("");
  }

  return (
    <div className="form-card">
      <div className="card-top">
        <span className="card-dot"></span>
        <h2 className="section-title">Add New Student</h2>
      </div>
      <p className="form-desc">Fill in the details below to register a student on the scoreboard.</p>

      {error && <p className="error-msg">⚠ {error}</p>}

      <form onSubmit={handleSubmit} className="add-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="studentName">Student Name</label>
            <input
              id="studentName"
              type="text"
              className="form-input"
              placeholder="e.g. Rahul Verma"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="studentScore">Score (0 – 100)</label>
            <input
              id="studentScore"
              type="number"
              className="form-input"
              placeholder="e.g. 75"
              min="0"
              max="100"
              value={score}
              onChange={(e) => setScore(e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="btn btn-add">
          + Add Student
        </button>
      </form>
    </div>
  );
}

export default AddStudentForm;
