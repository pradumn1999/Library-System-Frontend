import {  Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";
import Sidebar from "../components/Sidebar";
import axios from "axios";
import "tailwindcss";

export default function AdminPanel() {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/students", {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("API Response:", res.data);
      setStudents(res.data.students || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
     <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <main className="flex-1 flex flex-col">
        <Navbar />
        <div className="p-8 overflow-y-auto flex-1">
          <Routes>
            <Route path="new-student" element={<StudentForm />} />
            <Route path="students" element={<StudentTable  students={students} fetchStudents={fetchStudents}  />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
