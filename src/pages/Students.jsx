import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pencil, Trash2Icon } from "lucide-react";

const Students = () => {

  // ===============================
  // STEP 0: ALL STATES
  // ===============================

  const [students, setStudents] = useState([]);

  // STEP 1: store selected student
  const [selectedStudent, setSelectedStudent] = useState(null);

  // STEP 2: store input values
  const [formData, setFormData] = useState({
    name: "",
    roll: "",
    branch: ""
  });

  // ===============================
  // FETCH STUDENTS
  // ===============================

  useEffect(() => {
    async function fetchStudents() {
      const res = await axios.get("https://student-backend-swart.vercel.app/api/students/fetch");
      setStudents(res.data.students);
    }
    fetchStudents();
  }, []);

  // ===============================
  // DELETE STUDENT
  // ===============================

  async function handleDelete(id) {
    await axios.delete("https://student-backend-swart.vercel.app/api/students/delete", {
      data: { id }
    });

    setStudents(prev =>
      prev.filter(student => student._id !== id)
    );
  }

  // ===============================
  // STEP 3: CLICK ✏️ (OPEN FORM)
  // ===============================

  function handleUpdate(student) {
    setSelectedStudent(student);
  }

  // fill form when student selected
  useEffect(() => {
    if (selectedStudent) {
      setFormData({
        name: selectedStudent.name,
        roll: selectedStudent.roll,
        branch: selectedStudent.branch
      });
    }
  }, [selectedStudent]);

  // ===============================
  // INPUT CHANGE
  // ===============================

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  // ===============================
  // STEP 4 & 5: SAVE UPDATE
  // ===============================

  async function handleSave() {
    const res = await axios.put(
      "https://student-backend-swart.vercel.app/api/students/update",
      {
        id: selectedStudent._id,
        ...formData
      }
    );

    // STEP 5: update UI
    setStudents(prev =>
      prev.map(student =>
        student._id === selectedStudent._id
          ? res.data.updatedStudent
          : student
      )
    );

    // STEP 6: reset state
    setSelectedStudent(null);
    setFormData({ name: "", roll: "", branch: "" });
  }

  // ===============================
  // UI
  // ===============================

  return (
    <div className="p-6">

      {/* UPDATE FORM */}
      {selectedStudent && (
        <div className="mb-6 p-6 bg-gray-100 rounded-xl space-y-4">
          <h2 className="text-lg font-semibold">Update Student</h2>

          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="border p-2 w-full"
            placeholder="Name"
          />

          <input
            name="roll"
            value={formData.roll}
            onChange={handleChange}
            className="border p-2 w-full"
            placeholder="Roll No"
          />

          <input
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            className="border p-2 w-full"
            placeholder="Branch"
          />

          <div className="flex gap-3">
            <button
              onClick={handleSave}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Save
            </button>

            <button
              onClick={() => setSelectedStudent(null)}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* STUDENT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.map(student => (
          <div
            key={student._id}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h3 className="text-xl font-semibold">{student.name}</h3>
            <p>Roll No: {student.roll}</p>
            <p>Branch: {student.branch}</p>

            <div className="flex gap-4 mt-4">
              <Pencil
                className="cursor-pointer text-blue-600"
                onClick={() => handleUpdate(student)}
              />

              <Trash2Icon
                className="cursor-pointer text-red-500"
                onClick={() => handleDelete(student._id)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Students;
