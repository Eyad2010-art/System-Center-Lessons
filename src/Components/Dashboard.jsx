"use client";

import React, { useEffect, useState } from "react";
import { FaChalkboardTeacher } from "react-icons/fa";
import { PiStudentFill } from "react-icons/pi";
import { MdOutlineFactCheck } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { useRouter } from "next/navigation";

const Dashboard = () => {
  const router = useRouter();

  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);

  const [showTeacherForm, setShowTeacherForm] = useState(false);
  const [showStudentForm, setShowStudentForm] = useState(false);

  const [teacherData, setTeacherData] = useState({
    name: "",
    subject: "",
    time: "",
    phone: "",
  });

  const [studentData, setStudentData] = useState({
    name: "",
    grade: "",
    parentPhone: "",
  });

  useEffect(() => {
    const savedTeachers = JSON.parse(localStorage.getItem("teachers")) || [];

    const savedStudents = JSON.parse(localStorage.getItem("students")) || [];

    const savedAttendance =
      JSON.parse(localStorage.getItem("attendance")) || [];

    setTeachers(savedTeachers);
    setStudents(savedStudents);
    setAttendance(savedAttendance);
  }, []);

  const handleTeacherChange = (e) => {
    setTeacherData({
      ...teacherData,
      [e.target.name]: e.target.value,
    });
  };

  const handleStudentChange = (e) => {
    setStudentData({
      ...studentData,
      [e.target.name]: e.target.value,
    });
  };

  const addTeacher = (e) => {
    e.preventDefault();

    const newTeacher = {
      id: Date.now(),
      ...teacherData,
    };

    const updatedTeachers = [...teachers, newTeacher];

    setTeachers(updatedTeachers);

    localStorage.setItem("teachers", JSON.stringify(updatedTeachers));

    setTeacherData({
      name: "",
      subject: "",
      time: "",
      phone: "",
    });

    setShowTeacherForm(false);
  };

  const addStudent = (e) => {
    e.preventDefault();

    const newStudent = {
      id: Date.now(),
      ...studentData,
    };

    const updatedStudents = [...students, newStudent];

    setStudents(updatedStudents);

    localStorage.setItem("students", JSON.stringify(updatedStudents));

    setStudentData({
      name: "",
      grade: "",
      parentPhone: "",
    });

    setShowStudentForm(false);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center justify-between">
          <div>
            <p className="text-gray-500 mb-2">Total Teachers</p>

            <h2 className="text-3xl font-bold">{teachers.length}</h2>
          </div>

          <div className="bg-green-100 p-4 rounded-2xl">
            <FaChalkboardTeacher size={35} className="text-green-700" />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center justify-between">
          <div>
            <p className="text-gray-500 mb-2">Total Students</p>

            <h2 className="text-3xl font-bold">{students.length}</h2>
          </div>

          <div className="bg-blue-100 p-4 rounded-2xl">
            <PiStudentFill size={35} className="text-blue-700" />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center justify-between">
          <div>
            <p className="text-gray-500 mb-2">Today's Attendance</p>

            <h2 className="text-3xl font-bold">{attendance.length}</h2>
          </div>

          <div className="bg-orange-100 p-4 rounded-2xl">
            <MdOutlineFactCheck size={35} className="text-orange-700" />
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Teachers</h2>

        <div className="flex gap-4">
          <button
            onClick={() => setShowTeacherForm(true)}
            className="bg-green-700 text-white px-5 py-3 rounded-xl hover:bg-green-800 transition">
            Add Teacher
          </button>

          <button
            onClick={() => setShowStudentForm(true)}
            className="bg-blue-700 text-white px-5 py-3 rounded-xl hover:bg-blue-800 transition">
            Add Student
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachers.map((teacher) => (
          <div
            key={teacher.id}
            onClick={() => router.push(`/teacher/${teacher.id}`)}
            className="bg-white rounded-2xl shadow-lg p-6 cursor-pointer hover:scale-105 transition">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold">{teacher.name}</h3>

                <p className="text-gray-500">{teacher.subject}</p>
              </div>

              <div className="bg-green-100 p-4 rounded-2xl">
                <FaChalkboardTeacher size={28} className="text-green-700" />
              </div>
            </div>

            <div className="space-y-2">
              <p>Time: {teacher.time}</p>

              <p>Phone: {teacher.phone}</p>
            </div>
          </div>
        ))}
      </div>

      {showTeacherForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <form
            onSubmit={addTeacher}
            className="bg-white w-[450px] p-8 rounded-3xl relative">
            <button
              type="button"
              onClick={() => setShowTeacherForm(false)}
              className="absolute top-5 right-5 text-2xl">
              <IoClose />
            </button>

            <h2 className="text-3xl font-bold mb-6">Add Teacher</h2>

            <input
              type="text"
              name="name"
              placeholder="Teacher Name"
              value={teacherData.name}
              onChange={handleTeacherChange}
              className="w-full border p-3 rounded-xl mb-4 outline-none"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={teacherData.subject}
              onChange={handleTeacherChange}
              className="w-full border p-3 rounded-xl mb-4 outline-none"
            />

            <input
              type="text"
              name="time"
              placeholder="Time"
              value={teacherData.time}
              onChange={handleTeacherChange}
              className="w-full border p-3 rounded-xl mb-4 outline-none"
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={teacherData.phone}
              onChange={handleTeacherChange}
              className="w-full border p-3 rounded-xl mb-6 outline-none"
            />

            <button className="w-full bg-green-700 text-white p-3 rounded-xl">
              Save Teacher
            </button>
          </form>
        </div>
      )}

      {showStudentForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <form
            onSubmit={addStudent}
            className="bg-white w-[450px] p-8 rounded-3xl relative">
            <button
              type="button"
              onClick={() => setShowStudentForm(false)}
              className="absolute top-5 right-5 text-2xl">
              <IoClose />
            </button>

            <h2 className="text-3xl font-bold mb-6">Add Student</h2>

            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={studentData.name}
              onChange={handleStudentChange}
              className="w-full border p-3 rounded-xl mb-4 outline-none"
            />

            <input
              type="text"
              name="grade"
              placeholder="Grade"
              value={studentData.grade}
              onChange={handleStudentChange}
              className="w-full border p-3 rounded-xl mb-4 outline-none"
            />

            <input
              type="text"
              name="parentPhone"
              placeholder="Parent Phone"
              value={studentData.parentPhone}
              onChange={handleStudentChange}
              className="w-full border p-3 rounded-xl mb-6 outline-none"
            />

            <button className="w-full bg-blue-700 text-white p-3 rounded-xl">
              Save Student
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
