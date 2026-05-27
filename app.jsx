export default function StudentManagementUI() {
    const students = [
      {
        id: 101,
        name: "John",
        age: 20,
        course: "Python",
        marks: 90,
        attendance: "95%",
      },
      {
        id: 102,
        name: "Riya",
        age: 21,
        course: "Data Science",
        marks: 88,
        attendance: "92%",
      },
      {
        id: 103,
        name: "Arjun",
        age: 19,
        course: "Web Development",
        marks: 85,
        attendance: "89%",
      },
    ];
  
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 mb-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <h1 className="text-3xl md:text-5xl font-bold text-slate-800">
                  Student Management System
                </h1>
                <p className="text-slate-500 mt-2 text-sm md:text-base">
                  Manage student records, attendance, and academic details easily.
                </p>
              </div>
  
              <button className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg">
                + Add Student
              </button>
            </div>
          </div>
  
          {/* Dashboard Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <h2 className="text-slate-500 text-sm">Total Students</h2>
              <p className="text-4xl font-bold text-blue-600 mt-2">120</p>
            </div>
  
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <h2 className="text-slate-500 text-sm">Average Marks</h2>
              <p className="text-4xl font-bold text-green-600 mt-2">86%</p>
            </div>
  
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <h2 className="text-slate-500 text-sm">Attendance</h2>
              <p className="text-4xl font-bold text-purple-600 mt-2">91%</p>
            </div>
  
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <h2 className="text-slate-500 text-sm">Courses</h2>
              <p className="text-4xl font-bold text-orange-500 mt-2">12</p>
            </div>
          </div>
  
          {/* Search and Filters */}
          <div className="bg-white rounded-3xl shadow-lg p-6 mb-8 flex flex-col lg:flex-row gap-4 justify-between">
            <input
              type="text"
              placeholder="Search by student name or ID"
              className="w-full lg:w-1/2 border border-slate-300 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
  
            <div className="flex flex-col sm:flex-row gap-4">
              <select className="border border-slate-300 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500">
                <option>Sort by Name</option>
                <option>Sort by Marks</option>
                <option>Sort by ID</option>
              </select>
  
              <button className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-3 rounded-2xl transition-all duration-300">
                Search
              </button>
            </div>
          </div>
  
          {/* Student Form */}
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 mb-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">
              Student Registration
            </h2>
  
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <input
                type="text"
                placeholder="Student ID"
                className="border border-slate-300 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
  
              <input
                type="text"
                placeholder="Student Name"
                className="border border-slate-300 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
  
              <input
                type="number"
                placeholder="Age"
                className="border border-slate-300 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
  
              <input
                type="text"
                placeholder="Course"
                className="border border-slate-300 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
  
              <input
                type="number"
                placeholder="Marks"
                className="border border-slate-300 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
  
              <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl px-6 py-3 font-semibold transition-all duration-300 shadow-lg">
                Save Student
              </button>
            </div>
          </div>
  
          {/* Student Table */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-2xl font-bold text-slate-800">
                Student Records
              </h2>
            </div>
  
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="text-left px-6 py-4 text-slate-700">ID</th>
                    <th className="text-left px-6 py-4 text-slate-700">Name</th>
                    <th className="text-left px-6 py-4 text-slate-700">Age</th>
                    <th className="text-left px-6 py-4 text-slate-700">Course</th>
                    <th className="text-left px-6 py-4 text-slate-700">Marks</th>
                    <th className="text-left px-6 py-4 text-slate-700">Attendance</th>
                    <th className="text-center px-6 py-4 text-slate-700">Actions</th>
                  </tr>
                </thead>
  
                <tbody>
                  {students.map((student) => (
                    <tr
                      key={student.id}
                      className="border-b border-slate-100 hover:bg-slate-50 transition-all"
                    >
                      <td className="px-6 py-4">{student.id}</td>
                      <td className="px-6 py-4 font-semibold">
                        {student.name}
                      </td>
                      <td className="px-6 py-4">{student.age}</td>
                      <td className="px-6 py-4">{student.course}</td>
                      <td className="px-6 py-4">{student.marks}</td>
                      <td className="px-6 py-4">{student.attendance}</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2 justify-center">
                          <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm transition-all duration-300">
                            Edit
                          </button>
  
                          <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-sm transition-all duration-300">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
  
          {/* Footer */}
          <div className="text-center mt-8 text-slate-500 text-sm">
            © 2026 Student Management System | Designed using React & Tailwind CSS
          </div>
        </div>
      </div>
    );
  }
  