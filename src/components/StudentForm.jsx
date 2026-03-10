import React, { useState, useEffect } from "react";

function StudentForm({ addStudent, updateStudent, editStudent }) {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    age: "",
  });

  useEffect(() => {
    if (editStudent) {
      setStudent(editStudent);
    }
  }, [editStudent]);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    if (!student.name || !student.email || !student.age) {
      alert("All fields are required");
      return false;
    }

    const emailRegex = /\S+@\S+\.\S+/;

    if (!emailRegex.test(student.email)) {
      alert("Invalid email format");
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    if (editStudent) {
      updateStudent(student);
    } else {
      addStudent(student);
    }

    setStudent({
      name: "",
      email: "",
      age: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="grid md:grid-cols-4 gap-3 mb-6">
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={student.name}
        onChange={handleChange}
        className="border rounded-md p-2"
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={handleChange}
        className="border rounded-md p-2"
      />

      <input
        type="number"
        name="age"
        placeholder="Age"
        value={student.age}
        onChange={handleChange}
        className="border rounded-md p-2"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white rounded-md hover:bg-blue-700"
      >
        {editStudent ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default StudentForm;
