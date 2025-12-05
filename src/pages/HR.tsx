import React, { useState } from "react";
import EmployeeModal from "../components/EmployeeModal/EmployeeModal";
import ApproveLeaveModal from "../components/ApproveLeave/ApproveLeaveModal";

const HR: React.FC = () => {
  const [employees, setEmployees] = useState([
    {
      name: "Alex",
      department: "Engineering",
      email: "alex@example.com",
      username: "alex",
      password: "123",
      type: "employee",
    },
  ]);

  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const [editedEmployee, setEditedEmployee] = useState<Partial<Employee>>({});

  const addEmployee = (newEmployee: Employee) => {
    setEmployees((prevEmployees) => [...prevEmployees, newEmployee]);
  };

  const leaves = JSON.parse(localStorage.getItem("leaves") || "[]");

  const deleteEmployee = (index: number) => {
    const updatedEmployees = [...employees];
    updatedEmployees.splice(index, 1);
    setEmployees(updatedEmployees);
  };

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setEditedEmployee(employees[index]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditedEmployee((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = (index: number) => {
    const updatedEmployees = [...employees];
    updatedEmployees[index] = editedEmployee as Employee;
    setEmployees(updatedEmployees);
    setEditingIndex(null);
    setEditedEmployee({});
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-6 text-center text-blue-600">
        HR Policy Page
      </h1>

      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">
          Manage Employees
        </h2>
        <EmployeeModal addEmployee={addEmployee} />
      </div>

      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">
          Approve Leave Requests
        </h2>
        <ApproveLeaveModal leaves={leaves} />
      </div>

      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">
          Employee List
        </h2>
        {employees.length > 0 ? (
          <table className="table-auto w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-200">
                <th className="py-2 px-4 border border-gray-300">Name</th>
                <th className="py-2 px-4 border border-gray-300">Department</th>
                <th className="py-2 px-4 border border-gray-300">Email</th>
                <th className="py-2 px-4 border border-gray-300">Username</th>
                <th className="py-2 px-4 border border-gray-300">Password</th>
                <th className="py-2 px-4 border border-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee, index) => (
                <tr key={index} className="hover:bg-gray-100">
                  {editingIndex === index ? (
                    <>
                      <td className="py-2 px-4 border border-gray-300">
                        <input
                          type="text"
                          name="name"
                          value={editedEmployee.name || ""}
                          onChange={handleInputChange}
                          className="border px-2 py-1 rounded"
                        />
                      </td>
                      <td className="py-2 px-4 border border-gray-300">
                        <input
                          type="text"
                          name="department"
                          value={editedEmployee.department || ""}
                          onChange={handleInputChange}
                          className="border px-2 py-1 rounded"
                        />
                      </td>
                      <td className="py-2 px-4 border border-gray-300">
                        <input
                          type="email"
                          name="email"
                          value={editedEmployee.email || ""}
                          onChange={handleInputChange}
                          className="border px-2 py-1 rounded"
                        />
                      </td>
                      <td className="py-2 px-4 border border-gray-300">
                        <input
                          type="text"
                          name="username"
                          value={editedEmployee.username || ""}
                          onChange={handleInputChange}
                          className="border px-2 py-1 rounded"
                        />
                      </td>
                      <td className="py-2 px-4 border border-gray-300">
                        <input
                          type="text"
                          name="password"
                          value={editedEmployee.password || ""}
                          onChange={handleInputChange}
                          className="border px-2 py-1 rounded"
                        />
                      </td>
                      <td className="py-2 px-4 border border-gray-300">
                        <button
                          onClick={() => handleSave(index)}
                          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition duration-200"
                        >
                          Save
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="py-2 px-4 border border-gray-300">
                        {employee.name}
                      </td>
                      <td className="py-2 px-4 border border-gray-300">
                        {employee.department}
                      </td>
                      <td className="py-2 px-4 border border-gray-300">
                        {employee.email}
                      </td>
                      <td className="py-2 px-4 border border-gray-300">
                        {employee.username}
                      </td>
                      <td className="py-2 px-4 border border-gray-300">
                        {employee.password}
                      </td>
                      <td className="py-2 px-4 border border-gray-300">
                        <button
                          onClick={() => handleEdit(index)}
                          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-200 mr-2"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteEmployee(index)}
                          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-200"
                        >
                          Delete
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500">No employees found.</p>
        )}
      </div>
    </div>
  );
};

export default HR;
