import { useState } from "react";

function StudentRow({ student, index, onUpdateScore }) {
  const [inputScore, setInputScore] = useState(student.score);

  const isPass = student.score >= 40;

  function handleUpdate() {
    onUpdateScore(student.id, inputScore);
  }

  return (
    <tr className="student-row">
      <td className="cell-index">{index}</td>
      <td className="cell-name">{student.name}</td>
      <td className="cell-score">{student.score}</td>
      <td>
        <div className="update-group">
          <input
            type="number"
            className="score-input"
            value={inputScore}
            min="0"
            max="100"
            onChange={(e) => setInputScore(e.target.value)}
          />
          <button className="btn btn-update" onClick={handleUpdate}>
            Save
          </button>
        </div>
      </td>
      <td>
        {isPass ? (
          <span className="badge badge-pass">✓ Pass</span>
        ) : (
          <span className="badge badge-fail">✗ Fail</span>
        )}
      </td>
    </tr>
  );
}

export default StudentRow;
