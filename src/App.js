import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import studentsData from "./data/students.json";

function App() {

  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    setTimeout(() => {
      setStudents(studentsData);
      setLoading(false);
    }, 1000);

  }, []);

  const addStudent = (student) => {

    setStudents([
      ...students,
      { ...student, id: Date.now() }
    ]);

  };

  const updateStudent = (updatedStudent) => {

    setStudents(
      students.map((student) =>
        student.id === updatedStudent.id
          ? updatedStudent
          : student
      )
    );

    setEditStudent(null);
  };

  const deleteStudent = (id) => {

    if (window.confirm("Are you sure you want to delete?")) {

      setStudents(
        students.filter((student) => student.id !== id)
      );

    }

  };

  return (

    <div className="min-h-screen bg-gray-100 flex justify-center p-6">

      <div className="bg-white w-full max-w-4xl shadow-lg rounded-xl p-6">

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Student Management
        </h1>

        <StudentForm
          addStudent={addStudent}
          updateStudent={updateStudent}
          editStudent={editStudent}
        />

        {loading ? (

          <p className="text-center text-gray-500 mt-6">
            Loading students...
          </p>

        ) : (

          <StudentTable
            students={students}
            deleteStudent={deleteStudent}
            setEditStudent={setEditStudent}
          />

        )}

      </div>

    </div>

  );
}

export default App;