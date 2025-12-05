import type { ApproveLeaveModalProps, Leave } from "../../types";
import React, { useEffect, useState } from "react";

const ApproveLeaveModal: React.FC<ApproveLeaveModalProps> = () => {
  const [leaveRequests, setLeaveRequests] = useState<Leave[]>([]);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const savedLeaves = localStorage.getItem("leaves");

  useEffect(() => {
    console.log("Fetching leave requests from localStorage");
    if (savedLeaves) {
      setLeaveRequests(JSON.parse(savedLeaves));
    }
  }, []);

  const approveLeave = (id: number) => {
    const foundProduct = leaveRequests.find((p) => p.ID === id);

    console.log("Approving leave with ID:", foundProduct?.ID);
    foundProduct!.status = "Approved";

    const updatedLeaves = leaveRequests.map((leave) =>
      leave.ID === id ? foundProduct! : leave
    );

    setLeaveRequests(updatedLeaves);
    localStorage.setItem("leaves", JSON.stringify(updatedLeaves));
  };

  const denyLeave = (id: number) => {
    const foundProduct = leaveRequests.find((p) => p.ID === id);

    console.log("Denying leave with ID:", foundProduct?.ID);
    foundProduct!.status = "Denied";

    const updatedLeaves = leaveRequests.map((leave) =>
      leave.ID === id ? foundProduct! : leave
    );

    setLeaveRequests(updatedLeaves);
    localStorage.setItem("leaves", JSON.stringify(updatedLeaves));
  };

  return (
    <div>
      <button
        onClick={() => setIsModalOpen(true)}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Approve Leave Requests
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">Leave Requests</h2>
            {leaveRequests.length > 0 ? (
              <ul>
                {leaveRequests.map((leave) => (
                  <li key={leave.ID} className="mb-4">
                    <p>Leave Type: {leave.leaveType}</p>
                    <p>Start Date: {leave.startDate}</p>
                    <p>End Date: {leave.endDate}</p>
                    <p>Reason: {leave.reason}</p>
                    <p>Status: {leave.status}</p>
                    <button
                      onClick={() => {
                        approveLeave(leave.ID);
                      }}
                      className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => denyLeave(leave.ID)}
                      className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Deny
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No leave requests found.</p>
            )}
            <button
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApproveLeaveModal;
