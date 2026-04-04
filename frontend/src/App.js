import React, { useState } from "react";
import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";
import "./App.css";

function App() {
  const [refresh, setRefresh] = useState(false);

  const reload = () => setRefresh(!refresh);

  return (
    <div className="container">
      <h1>Student Management System</h1>
      <AddStudent onAdd={reload} />
      <StudentList refresh={refresh} onChange={reload} />
    </div>
  );
}

export default App;