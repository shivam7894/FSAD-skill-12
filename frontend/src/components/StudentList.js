import React, { useEffect, useState } from "react";
import axios from "axios";

export default function StudentList({ refresh, onChange }) {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8080/students")
      .then(res => setStudents(res.data));
  }, [refresh]);

  const deleteStudent = (id) => {
    axios.delete(`http://localhost:8080/students/${id}`)
      .then(() => onChange());
  };

  const updateStudent = () => {
    axios.put(`http://localhost:8080/students/${editStudent.id}`, editStudent)
      .then(() => {
        setEditStudent(null);
        onChange();
      });
  };

  return (
    <div className="card">
      <h2>Students</h2>

      {editStudent && (
        <div>
          <h3>Edit Student</h3>
          <input value={editStudent.name} onChange={(e) => setEditStudent({...editStudent, name: e.target.value})}/>
          <input value={editStudent.email} onChange={(e) => setEditStudent({...editStudent, email: e.target.value})}/>
          <input value={editStudent.course} onChange={(e) => setEditStudent({...editStudent, course: e.target.value})}/>
          <button className="update-btn" onClick={updateStudent}>Update</button>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Course</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td>
                <button className="update-btn" onClick={() => setEditStudent(s)}>Edit</button>
                <button className="delete-btn" onClick={() => deleteStudent(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}