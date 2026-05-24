"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { FaChalkboardTeacher } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { MdDelete } from "react-icons/md";

const TeacherPage = () => {
  const params = useParams();

  const [teacher, setTeacher] = useState(null);
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const [studentData, setStudentData] = useState({
    name: "",
    grade: "",
    parentPhone: "",
    age: "",
  });

  useEffect(() => {
    const teachers = JSON.parse(localStorage.getItem("teachers")) || [];

    const studentsData = JSON.parse(localStorage.getItem("students")) || [];

    const foundTeacher = teachers.find((t) => t.id == params.id);

    setTeacher(foundTeacher);
    setStudents(studentsData);
  }, [params.id]);

  const handleChange = (e) => {
    setStudentData({
      ...studentData,
      [e.target.name]: e.target.value,
    });
  };

  const addStudent = (e) => {
    e.preventDefault();

    if (
      !studentData.name ||
      !studentData.grade ||
      !studentData.age ||
      !studentData.parentPhone
    ) {
      setError("Please fill all fields");
      return;
    }

    setError("");

    const newStudent = {
      id: Date.now(),
      teacherId: params.id,
      ...studentData,
    };

    const updatedStudents = [...students, newStudent];

    setStudents(updatedStudents);

    localStorage.setItem("students", JSON.stringify(updatedStudents));

    setStudentData({
      name: "",
      grade: "",
      parentPhone: "",
      age: "",
    });

    setShowForm(false);
  };

  const removeStudent = (id) => {
    const updatedStudents = students.filter((student) => student.id !== id);

    setStudents(updatedStudents);

    localStorage.setItem("students", JSON.stringify(updatedStudents));
  };

  const teacherStudents = students.filter(
    (student) => student.teacherId == params.id,
  );

  if (!teacher) {
    return <div className="p-10 text-2xl font-bold">Teacher Not Found</div>;
  }

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">{teacher.name}</h1>

            <p className="text-gray-500 text-lg">{teacher.subject}</p>
          </div>

          <div className="bg-green-100 p-5 rounded-3xl">
            <FaChalkboardTeacher size={40} className="text-green-700" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gray-100 p-5 rounded-2xl">
            <p className="text-gray-500 mb-2">Subject</p>

            <h2 className="text-2xl font-bold">{teacher.subject}</h2>
          </div>

          <div className="bg-gray-100 p-5 rounded-2xl">
            <p className="text-gray-500 mb-2">Time</p>

            <h2 className="text-2xl font-bold">{teacher.time}</h2>
          </div>

          <div className="bg-gray-100 p-5 rounded-2xl">
            <p className="text-gray-500 mb-2">Phone</p>

            <h2 className="text-2xl font-bold">{teacher.phone}</h2>
          </div>

          <div className="bg-gray-100 p-5 rounded-2xl">
            <p className="text-gray-500 mb-2">Total Students</p>

            <h2 className="text-2xl font-bold">{teacherStudents.length}</h2>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Students</h2>

          <button
            onClick={() => setShowForm(true)}
            className="bg-green-700 text-white px-5 py-3 rounded-2xl hover:bg-green-800 transition">
            Add Student
          </button>
        </div>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-4">Student Name</th>

              <th className="p-4">Grade</th>

              <th className="p-4">Age</th>

              <th className="p-4">Parent Phone</th>

              <th className="p-4 text-center">Remove</th>
            </tr>
          </thead>

          <tbody>
            {teacherStudents.map((student) => (
              <tr
                key={student.id}
                className="border-b hover:bg-gray-50 transition">
                <td className="p-4 font-semibold">{student.name}</td>

                <td className="p-4">{student.grade}</td>

                <td className="p-4">{student.age}</td>

                <td className="p-4">{student.parentPhone}</td>

                <td className="p-4 flex justify-center">
                  <button
                    onClick={() => removeStudent(student.id)}
                    className="bg-red-100 p-3 rounded-xl hover:bg-red-200 transition">
                    <MdDelete size={22} className="text-red-600" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <form
            onSubmit={addStudent}
            className="bg-white w-[500px] p-8 rounded-3xl relative">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="absolute top-5 right-5 text-2xl">
              <IoClose />
            </button>

            <h2 className="text-3xl font-bold mb-6">Add Student</h2>

            {error && (
              <div className="bg-red-100 text-red-600 p-3 rounded-xl mb-4">
                {error}
              </div>
            )}

            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={studentData.name}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl mb-4 outline-none"
            />

            <input
              type="text"
              name="grade"
              placeholder="Grade"
              value={studentData.grade}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl mb-4 outline-none"
            />

            <input
              type="number"
              name="age"
              placeholder="Age"
              value={studentData.age}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl mb-4 outline-none"
            />

            <input
              type="text"
              name="parentPhone"
              placeholder="Parent Phone"
              value={studentData.parentPhone}
              onChange={handleChange}
              className="w-full border p-6 rounded-xl mb-6 outline-none"
            />

            <button className="w-full bg-green-700 text-white p-3 rounded-xl hover:bg-green-800 transition">
              Save Student
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default TeacherPage;
