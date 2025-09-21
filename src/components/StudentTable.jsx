import axios from "axios";
import "tailwindcss";

export default function StudentTable({ students=[], fetchStudents }) {



  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/students/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchStudents();
    } catch (err) {
      console.error(err);
      alert("Error deleting student");
    }
  };

  return (
    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-3">Name</th>
          <th className="p-3">Email</th>
          <th className="p-3">Phone</th>
          <th className="p-3">Gender</th>
          <th className="p-3">Plan</th>
          <th className="p-3">Joining Date</th>
          <th className="p-3">Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id} className="border-b">
            <td className="p-3">{student.name}</td>
            <td className="p-3">{student.email}</td>
            <td className="p-3">{student.phone}</td>
            <td className="p-3">{student.gender}</td>
            <td className="p-3">{student.plan}</td>
            <td className="p-3"> {new Date(student.joining_date).toLocaleDateString()}</td>
            <td className="p-3 space-x-2">
              {/* Update/Edit button optional */}
              <button className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600" onClick={() => handleDelete(student.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
