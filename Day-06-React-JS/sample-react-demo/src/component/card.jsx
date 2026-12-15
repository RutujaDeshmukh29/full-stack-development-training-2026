function Card({ name, rollNo, department }) {
  return (
    <article className="demo-card student-card">
      <span className="demo-card-badge">Student Information</span>
      <h3>Student Profile</h3>

      <div className="student-row">
        <span className="student-label">Student Name</span>
        <strong className="student-value">{name}</strong>
      </div>

      <div className="student-row">
        <span className="student-label">Roll No</span>
        <strong className="student-value">{rollNo}</strong>
      </div>

      <div className="student-row">
        <span className="student-label">Department</span>
        <strong className="student-value">{department}</strong>
      </div>
    </article>
  );
}

export default Card;
