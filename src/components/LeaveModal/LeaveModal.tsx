import React, { useState } from "react";
import type { Leave } from "../../types";
import type { LeaveModalProps } from "../../types";

const LeaveModal: React.FC<LeaveModalProps> = ({ addLeave }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const [formData, setFormData] = useState<Leave>({
    ID: 0,
    leaveType: "",
    startDate: new Date(),
    endDate: new Date(),
    reason: "",
    status: "Pending",
  });

  const handleOpen = () => {
    console.log("Opening Leave Modal");

    const savedLeaves = localStorage.getItem("leaves");
    let newID = 1;

    if (savedLeaves) {
      const leaveRequests = JSON.parse(savedLeaves) as Leave[];
      const maxID = Math.max(...leaveRequests.map((leave) => leave.ID));
      newID = maxID + 1;
    }

    setFormData((prevData) => ({
      ...prevData,
      ID: newID,
    }));

    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      ID: 0,
      leaveType: "",
      startDate: new Date(),
      endDate: new Date(),
      reason: "",
      status: "Pending",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    console.log(`Changing ${name} to ${value}`);
    setFormData((prevData) => ({
      ...prevData,
      [name]:
        name === "startDate" || name === "endDate" ? new Date(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Leave Request Submitted:", formData);
    const { ID, leaveType, startDate, endDate, reason } = formData;
    if (ID && leaveType && startDate && endDate && reason) {
      addLeave(formData);
      resetForm();
      handleClose();
    } else {
      alert("Please fill out all fields before submitting.");
    }
  };

  return (
    <div>
      <button
        onClick={handleOpen}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        New Leave Request
      </button>

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">Add New Leave Request</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">ID</label>
                <input
                  type="number"
                  name="ID"
                  value={formData.ID}
                  readOnly
                  className="w-full px-3 py-2 border rounded"
                  placeholder="Enter Leave ID"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">
                  Leave Type
                </label>
                <input
                  type="text"
                  name="leaveType"
                  value={formData.leaveType}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded"
                  placeholder="Enter leave type"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate.toISOString().split("T")[0]}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded"
                  placeholder="Enter start date"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate.toISOString().split("T")[0]}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded"
                  placeholder="Enter end date"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Reason</label>
                <input
                  type="text"
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded"
                  placeholder="Enter reason"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2 mr-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaveModal;
