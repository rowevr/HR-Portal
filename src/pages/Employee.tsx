import React, { useState } from "react";
import LeaveModal from "../components/LeaveModal/LeaveModal";
import type { Leave } from "../types";

const Employee: React.FC = () => {
  const savedData = localStorage.getItem("leaves");
  const existingLeaves = savedData
    ? (JSON.parse(savedData) as Leave[]).map((leave) => ({
        ...leave,
        startDate: new Date(leave.startDate), 
        endDate: new Date(leave.endDate), 
      }))
    : [];
  const [leaves, setLeaves] = useState<Leave[]>(existingLeaves); 

  const addLeave = (newLeave: Leave) => {
    setLeaves((prevLeaves) => [...prevLeaves, newLeave]);
    if (savedData === null) {
      localStorage.setItem("leaves", JSON.stringify([newLeave]));
    } else {
      existingLeaves.push(newLeave);
      localStorage.setItem("leaves", JSON.stringify(existingLeaves));
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-6 text-center text-blue-600">
        Employee Portal
      </h1>

      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">
          Submit Leave Request
        </h2>
        <LeaveModal addLeave={addLeave} />
      </div>

      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">
          My Leave Requests
        </h2>
        {leaves.length > 0 ? (
          <table className="table-auto w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-200">
                <th className="py-2 px-4 border border-gray-300">ID</th>
                <th className="py-2 px-4 border border-gray-300">Leave Type</th>
                <th className="py-2 px-4 border border-gray-300">Start Date</th>
                <th className="py-2 px-4 border border-gray-300">End Date</th>
                <th className="py-2 px-4 border border-gray-300">Reason</th>
                <th className="py-2 px-4 border border-gray-300">Status</th>
              </tr>
            </thead>
            <tbody>
              {leaves.map((leave, index) => (
                <tr key={index} className="hover:bg-gray-100">
                  <td className="py-2 px-4 border border-gray-300">
                    {leave.ID}
                  </td>
                  <td className="py-2 px-4 border border-gray-300">
                    {leave.leaveType}
                  </td>
                  <td className="py-2 px-4 border border-gray-300">
                    {leave.startDate.toDateString()}
                  </td>
                  <td className="py-2 px-4 border border-gray-300">
                    {leave.endDate.toDateString()}
                  </td>
                  <td className="py-2 px-4 border border-gray-300">
                    {leave.reason}
                  </td>
                  <td className="py-2 px-4 border border-gray-300">
                    {leave.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500">No leave requests found.</p>
        )}
      </div>
    </div>
  );
};

export default Employee;
