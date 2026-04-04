import React, { useState } from "react";
import axios from "axios";

export default function AddStudent({ onAdd }) {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://localhost:8080/students", student)
      .then(() => {
        setStudent({ name: "", email: "", course: "" });
        onAdd(); // refresh list
      });
  };

  return (
    <div className="card">
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={student.name} onChange={handleChange} placeholder="Name" required />
        <input name="email" value={student.email} onChange={handleChange} placeholder="Email" required />
        <input name="course" value={student.course} onChange={handleChange} placeholder="Course" required />
        <button className="add-btn">Add</button>
      </form>
    </div>
  );
}